import * as quizService from '../services/quiz.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const getQuiz = asyncHandler(async (req, res) => res.json({ success: true, data: { quiz: await quizService.getQuizForLesson(req.params.lessonId) } }));
export const submitQuiz = asyncHandler(async (req, res) => res.json({ success: true, data: await quizService.submitQuiz(req.user._id, req.params.quizId, req.body.answers) }));
