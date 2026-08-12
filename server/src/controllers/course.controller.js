import * as courseService from '../services/course.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const listCourses = asyncHandler(async (_req, res) => res.json({ success: true, data: { courses: await courseService.listCourses() } }));
export const getCourse = asyncHandler(async (req, res) => res.json({ success: true, data: { course: await courseService.getCourseBySlug(req.params.slug) } }));
export const getModule = asyncHandler(async (req, res) => res.json({ success: true, data: { module: await courseService.getModule(req.params.moduleId) } }));
export const listLessons = asyncHandler(async (req, res) => res.json({ success: true, data: { lessons: await courseService.listModuleLessons(req.params.moduleId) } }));
export const getLesson = asyncHandler(async (req, res) => res.json({ success: true, data: { lesson: await courseService.getLesson(req.params.lessonId) } }));
export const search = asyncHandler(async (req, res) => {
  const lessons = await courseService.searchLessons(req.query.q || '');
  res.json({ success: true, data: { lessons } });
});
