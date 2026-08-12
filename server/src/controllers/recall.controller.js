import * as recallService from '../services/recall.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const getRecall = asyncHandler(async (req, res) => res.json({ success: true, data: { recall: await recallService.getRecallForLesson(req.params.lessonId) } }));
export const submitRecall = asyncHandler(async (req, res) => res.json({ success: true, data: await recallService.submitRecall(req.user._id, req.params.recallId, req.body.answer) }));
