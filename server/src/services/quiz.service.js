import { Quiz } from '../models/quiz.model.js';
import { Lesson } from '../models/lesson.model.js';
import { notFound } from '../utils/api-error.js';
import { recordRequirementProgress } from './progress.service.js';

const equalNumbers = (a, b) => a.length === b.length && [...a].sort().every((value, index) => value === [...b].sort()[index]);

export async function getQuizForLesson(lessonId) { const quiz = await Quiz.findOne({ lessonId }).lean(); if (!quiz) throw notFound('Quiz'); return quiz; }

export async function submitQuiz(userId, quizId, answers) {
  const quiz = await Quiz.findById(quizId).select('+questions.correctAnswers +questions.explanation').lean();
  if (!quiz) throw notFound('Quiz');
  const answerMap = new Map(answers.map((answer) => [answer.questionId, answer.selected]));
  const results = quiz.questions.map((question) => {
    const selected = answerMap.get(question._id.toString()) || []; const correct = equalNumbers(selected, question.correctAnswers);
    return { questionId: question._id, correct, correctAnswers: question.correctAnswers, explanation: question.explanation };
  });
  const score = Math.round((results.filter((item) => item.correct).length / quiz.questions.length) * 100);
  const lesson = await Lesson.findById(quiz.lessonId).lean(); const passed = score >= quiz.passingScore;
  const progress = await recordRequirementProgress({ userId, lesson, requirement: 'quiz', passed, score });
  return { score, passed, passingScore: quiz.passingScore, results, progress };
}
