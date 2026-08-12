import { Router } from 'express';
import { CourseModule } from '../models/module.model.js';
import * as course from '../controllers/course.controller.js';

const router = Router();
router.get('/search', course.search);
router.get('/courses', course.listCourses);
router.get('/courses/:courseId/modules', async (req, res, next) => {
  try { const modules = await CourseModule.find({ courseId: req.params.courseId, isPublished: true }).sort({ order: 1 }).lean(); res.json({ success: true, data: { modules } }); } catch (error) { next(error); }
});
router.get('/courses/:slug', course.getCourse);
router.get('/modules/:moduleId', course.getModule);
router.get('/modules/:moduleId/lessons', course.listLessons);
router.get('/lessons/:lessonId', course.getLesson);
export default router;
