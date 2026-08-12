import { CodeRecall } from '../models/recall.model.js';
import { Lesson } from '../models/lesson.model.js';
import { notFound } from '../utils/api-error.js';
import { recordRequirementProgress } from './progress.service.js';

const usableRecall = (lessonId) => ({ lessonId, type: { $exists: true }, question: { $exists: true } });
const normalise = (value) => Array.isArray(value) ? value.map((item) => item.trim()).join('\u0000') : value.trim().toLowerCase();

export async function getRecallForLesson(lessonId) {
  const recall = await CodeRecall.findOne(usableRecall(lessonId)).lean();
  if (!recall) throw notFound('Code recall activity');
  return recall;
}

export async function submitRecall(userId, recallId, answer) {
  const recall = await CodeRecall.findOne({ _id: recallId, type: { $exists: true }, question: { $exists: true } }).select('+correctAnswer').lean();
  if (!recall) throw notFound('Code recall activity');
  const correct = normalise(answer) === normalise(recall.correctAnswer);
  const lesson = await Lesson.findById(recall.lessonId).lean();
  const progress = await recordRequirementProgress({ userId, lesson, requirement: 'recall', passed: correct, score: correct ? 100 : 0 });
  return { correct, explanation: recall.explanation, progress };
}
