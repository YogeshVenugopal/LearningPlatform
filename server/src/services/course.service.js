import { Course } from '../models/course.model.js';
import { CourseModule } from '../models/module.model.js';
import { Lesson } from '../models/lesson.model.js';
import { notFound } from '../utils/api-error.js';

const publicFilter = { isPublished: true };

export async function listCourses() {
  return Course.find(publicFilter).sort({ createdAt: 1 }).lean();
}

export async function getCourseBySlug(slug) {
  const course = await Course.findOne({ slug, ...publicFilter }).lean();
  if (!course) throw notFound('Course');
  const modules = await CourseModule.find({ courseId: course._id, isPublished: true }).select('-prerequisiteModuleId').sort({ order: 1 }).lean();
  return { ...course, modules };
}

export async function getModule(moduleId) {
  const module = await CourseModule.findOne({ _id: moduleId, isPublished: true }).lean();
  if (!module) throw notFound('Module');
  return module;
}

export async function listModuleLessons(moduleId) {
  await getModule(moduleId);
  return Lesson.find({ moduleId, isPublished: true }).select('-prerequisites').sort({ order: 1 }).lean();
}

export async function getLesson(lessonId) {
  const lesson = await Lesson.findOne({ _id: lessonId, isPublished: true }).select('-prerequisites').lean();
  if (!lesson) throw notFound('Lesson');
  return lesson;
}

export async function searchLessons(query) {
  if (!query?.trim()) return [];
  const lessons = await Lesson.find({ $text: { $search: query }, isPublished: true }, { score: { $meta: 'textScore' } })
    .select('title slug type difficulty moduleId courseId content.introduction')
    .sort({ score: { $meta: 'textScore' } }).limit(20).lean();
  // Attach the owning course slug so clients can build correct lesson links
  // now that the platform holds multiple courses (search spans all of them).
  const courseIds = [...new Set(lessons.map((lesson) => String(lesson.courseId)))];
  const courses = await Course.find({ _id: { $in: courseIds } }).select('slug').lean();
  const slugByCourse = new Map(courses.map((course) => [String(course._id), course.slug]));
  return lessons.map((lesson) => ({ ...lesson, courseSlug: slugByCourse.get(String(lesson.courseId)) }));
}
