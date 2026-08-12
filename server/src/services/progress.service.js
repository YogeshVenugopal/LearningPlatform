import { Course } from '../models/course.model.js';
import { CourseModule } from '../models/module.model.js';
import { Lesson } from '../models/lesson.model.js';
import { Quiz } from '../models/quiz.model.js';
import { CodeRecall } from '../models/recall.model.js';
import { UserProgress } from '../models/progress.model.js';
import { ApiError, notFound } from '../utils/api-error.js';

async function getRequirements(lessonId) {
  const [hasRecall, hasQuiz] = await Promise.all([
    CodeRecall.exists({ lessonId, type: { $exists: true }, question: { $exists: true } }),
    Quiz.exists({ lessonId }),
  ]);
  return { recall: Boolean(hasRecall), quiz: Boolean(hasQuiz) };
}

async function assertLessonRequirements(userId, lesson) {
  const [requirements, progress] = await Promise.all([getRequirements(lesson._id), UserProgress.findOne({ userId, lessonId: lesson._id }).lean()]);
  const missing = [];
  if (requirements.recall && !progress?.recallCompleted) missing.push('the code recall activity');
  if (requirements.quiz && !progress?.quizCompleted) missing.push('the quick quiz');
  if (missing.length) throw new ApiError(409, 'LESSON_REQUIREMENTS_INCOMPLETE', `Complete ${missing.join(' and ')} before marking this lesson complete.`);
}

export async function updateLessonProgress(userId, lessonId, data) {
  const lesson = await Lesson.findById(lessonId).lean();
  if (!lesson) throw notFound('Lesson');
  if (data.status === 'COMPLETED') {
    await assertLessonRequirements(userId, lesson);
  }
  const completedAt = data.status === 'COMPLETED' ? new Date() : null;
  return UserProgress.findOneAndUpdate(
    { userId, lessonId },
    { $set: { courseId: lesson.courseId, moduleId: lesson.moduleId, status: data.status, score: data.score ?? null, completedAt, lastAccessedAt: new Date() }, $setOnInsert: { attempts: 0, recallCompleted: false, quizCompleted: false } },
    { upsert: true, new: true, runValidators: true },
  ).lean();
}

export async function recordRequirementProgress({ userId, lesson, requirement, passed, score }) {
  const requirementField = requirement === 'recall' ? 'recallCompleted' : 'quizCompleted';
  const set = { courseId: lesson.courseId, moduleId: lesson.moduleId, score, lastAccessedAt: new Date() };
  if (passed) set[requirementField] = true;
  // A path must never appear in more than one update operator: MongoDB rejects
  // overlapping operators (e.g. $set + $setOnInsert on the same field) with
  // error code 40 (ConflictingUpdateOperators), which would fail every submit.
  const update = {
    $set: set,
    $setOnInsert: { status: 'IN_PROGRESS', completedAt: null },
    $inc: { attempts: 1 },
  };
  return UserProgress.findOneAndUpdate({ userId, lessonId: lesson._id }, update, { upsert: true, new: true, runValidators: true }).lean();
}

export async function getProgressSummary(userId, courseId) {
  const courseFilter = courseId ? { courseId } : {};
  const [progress, modules, lessons, courses] = await Promise.all([
    UserProgress.find({ userId, ...courseFilter }).lean(),
    CourseModule.find(courseId ? { courseId, isPublished: true } : { isPublished: true }).sort({ order: 1 }).lean(),
    Lesson.find(courseId ? { courseId, isPublished: true } : { isPublished: true }).select('_id moduleId courseId title order estimatedMinutes').lean(),
    Course.find({ isPublished: true }).select('_id milestone').sort({ milestone: 1 }).lean(),
  ]);
  // The curriculum is a fixed path (HTML -> CSS -> ... -> Deploy) marked by each
  // course's milestone. Modules are ordered by course milestone first, then
  // module order, so "next lesson" follows the learning path instead of jumping
  // between courses whose modules share the same order number.
  const courseOrder = new Map(courses.map((course, index) => [course._id.toString(), course.milestone ?? index]));
  const orderedModules = [...modules].sort(
    (left, right) => (courseOrder.get(left.courseId.toString()) ?? Number.MAX_SAFE_INTEGER) - (courseOrder.get(right.courseId.toString()) ?? Number.MAX_SAFE_INTEGER) || left.order - right.order,
  );
  const completedLessonIds = new Set(progress.filter((item) => item.status === 'COMPLETED').map((item) => item.lessonId.toString()));
  const progressByLesson = new Map(progress.map((item) => [item.lessonId.toString(), item]));
  const moduleOrder = new Map(orderedModules.map((module, index) => [module._id.toString(), index]));
  const lessonCounts = new Map(); const doneCounts = new Map();
  lessons.forEach((lesson) => { const key = lesson.moduleId.toString(); lessonCounts.set(key, (lessonCounts.get(key) || 0) + 1); if (completedLessonIds.has(lesson._id.toString())) doneCounts.set(key, (doneCounts.get(key) || 0) + 1); });
  const lessonsByModule = new Map();
  [...lessons]
    .sort((a, b) => (moduleOrder.get(a.moduleId.toString()) ?? 0) - (moduleOrder.get(b.moduleId.toString()) ?? 0) || a.order - b.order)
    .forEach((lesson) => {
      const key = lesson.moduleId.toString();
      const bucket = lessonsByModule.get(key) || [];
      bucket.push({ lessonId: lesson._id.toString(), title: lesson.title, order: lesson.order, status: progressByLesson.get(lesson._id.toString())?.status || 'NOT_STARTED' });
      lessonsByModule.set(key, bucket);
    });
  const moduleProgress = modules.map((module) => {
    const total = lessonCounts.get(module._id.toString()) || 0; const completed = doneCounts.get(module._id.toString()) || 0;
    const percent = total ? Math.round((completed / total) * 100) : 0;
    const state = completed === total && total ? 'COMPLETED' : completed ? 'IN_PROGRESS' : 'NOT_STARTED';
    return { moduleId: module._id, courseId: module.courseId, title: module.title, order: module.order, totalLessons: total, completedLessons: completed, percent, available: true, state, lessons: lessonsByModule.get(module._id.toString()) || [] };
  });
  const completed = completedLessonIds.size;
  const next = lessons
    .filter((lesson) => !completedLessonIds.has(lesson._id.toString()))
    .sort((a, b) => (moduleOrder.get(a.moduleId.toString()) ?? 0) - (moduleOrder.get(b.moduleId.toString()) ?? 0) || a.order - b.order)[0] || null;
  return { overall: { completedLessons: completed, totalLessons: lessons.length, percent: lessons.length ? Math.round((completed / lessons.length) * 100) : 0 }, modules: moduleProgress, nextLesson: next || null, lessonProgress: [...progressByLesson.values()] };
}
