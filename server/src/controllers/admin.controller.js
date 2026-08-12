import { Course } from '../models/course.model.js';
import { CourseModule } from '../models/module.model.js';
import { Lesson } from '../models/lesson.model.js';
import { Quiz } from '../models/quiz.model.js';
import { CodeRecall } from '../models/recall.model.js';
import { User } from '../models/user.model.js';
import { UserProgress } from '../models/progress.model.js';
import { Bookmark } from '../models/bookmark.model.js';
import { Note } from '../models/note.model.js';
import { asyncHandler } from '../utils/async-handler.js';
import { notFound } from '../utils/api-error.js';

export const createCourse = asyncHandler(async (req, res) => res.status(201).json({ success: true, data: { course: await Course.create(req.body) } }));
export const listCourses = asyncHandler(async (_req, res) => {
  const [courses, moduleCounts, lessonCounts] = await Promise.all([
    Course.find().sort({ createdAt: -1 }).lean(),
    CourseModule.aggregate([{ $group: { _id: '$courseId', count: { $sum: 1 } } }]),
    Lesson.aggregate([{ $group: { _id: '$courseId', count: { $sum: 1 } } }]),
  ]);
  const modulesByCourse = new Map(moduleCounts.map((item) => [item._id.toString(), item.count]));
  const lessonsByCourse = new Map(lessonCounts.map((item) => [item._id.toString(), item.count]));
  const coursesWithStats = courses.map((course) => ({ ...course, moduleCount: modulesByCourse.get(course._id.toString()) || 0, lessonCount: lessonsByCourse.get(course._id.toString()) || 0 }));
  res.json({ success: true, data: { courses: coursesWithStats } });
});
export const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!course) throw notFound('Course');
  res.json({ success: true, data: { course } });
});
export const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) throw notFound('Course');
  const lessonIds = await Lesson.find({ courseId: course._id }).distinct('_id');
  await Promise.all([
    CourseModule.deleteMany({ courseId: course._id }),
    Lesson.deleteMany({ courseId: course._id }),
    Quiz.deleteMany({ lessonId: { $in: lessonIds } }),
    CodeRecall.deleteMany({ lessonId: { $in: lessonIds } }),
    UserProgress.deleteMany({ $or: [{ courseId: course._id }, { lessonId: { $in: lessonIds } }] }),
    Bookmark.deleteMany({ lessonId: { $in: lessonIds } }),
    Note.deleteMany({ lessonId: { $in: lessonIds } }),
  ]);
  res.json({ success: true, data: { message: 'Course deleted.' } });
});
export const createModule = asyncHandler(async (req, res) => res.status(201).json({ success: true, data: { module: await CourseModule.create(req.body) } }));
export const createLesson = asyncHandler(async (req, res) => res.status(201).json({ success: true, data: { lesson: await Lesson.create(req.body) } }));
export const updateLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!lesson) throw notFound('Lesson'); res.json({ success: true, data: { lesson } });
});
export const deleteLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findByIdAndDelete(req.params.id);
  if (!lesson) throw notFound('Lesson');
  await Promise.all([Quiz.deleteOne({ lessonId: lesson._id }), CodeRecall.deleteOne({ lessonId: lesson._id }), UserProgress.deleteMany({ lessonId: lesson._id })]);
  res.json({ success: true, data: { message: 'Lesson deleted.' } });
});
export const createQuiz = asyncHandler(async (req, res) => res.status(201).json({ success: true, data: { quiz: await Quiz.create(req.body) } }));
export const createRecall = asyncHandler(async (req, res) => res.status(201).json({ success: true, data: { recall: await CodeRecall.create(req.body) } }));
export const listUsers = asyncHandler(async (_req, res) => res.json({ success: true, data: { users: await User.find().sort({ createdAt: -1 }).select('name email role createdAt').lean() } }));
export const userProgress = asyncHandler(async (req, res) => res.json({ success: true, data: { progress: await UserProgress.find({ userId: req.params.userId }).populate('lessonId', 'title').lean() } }));
