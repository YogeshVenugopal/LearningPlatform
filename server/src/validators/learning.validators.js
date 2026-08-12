import { z } from 'zod';

export const progressSchema = z.object({ status: z.enum(['IN_PROGRESS', 'COMPLETED']), score: z.number().min(0).max(100).nullable().optional() });
export const quizSubmissionSchema = z.object({ answers: z.array(z.object({ questionId: z.string().length(24), selected: z.array(z.number().int().nonnegative()) })).min(1) });
export const recallSubmissionSchema = z.object({ answer: z.union([z.string().trim().min(1).max(1000), z.array(z.string().trim().min(1).max(1000)).min(1).max(20)]) });
export const bookmarkSchema = z.object({ lessonId: z.string().length(24) });
export const noteSchema = z.object({ lessonId: z.string().length(24), body: z.string().trim().min(1).max(5000) });
export const noteUpdateSchema = z.object({ body: z.string().trim().min(1).max(5000) });
export const recallSchema = z.object({
  lessonId: z.string().length(24), title: z.string().trim().min(2).max(120),
  type: z.enum(['FILL_BLANK', 'MULTIPLE_CHOICE', 'CODE_SELECTION', 'CODE_ORDERING', 'IDENTIFY_CONCEPT']),
  question: z.string().trim().min(4).max(1000), code: z.string().min(1).max(10000), options: z.array(z.string().min(1).max(2000)).max(20).default([]),
  correctAnswer: z.union([z.string().trim().min(1).max(2000), z.array(z.string().trim().min(1).max(2000)).min(1).max(20)]),
  explanation: z.string().trim().min(4).max(3000), order: z.number().int().min(1).optional(),
});
