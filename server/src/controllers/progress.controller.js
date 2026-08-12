import * as progressService from '../services/progress.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const getProgress = asyncHandler(async (req, res) => res.json({ success: true, data: await progressService.getProgressSummary(req.user._id, req.params.courseId) }));
export const updateProgress = asyncHandler(async (req, res) => res.json({ success: true, data: { progress: await progressService.updateLessonProgress(req.user._id, req.params.lessonId, req.body) } }));
