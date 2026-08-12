import { z } from 'zod';

export const courseSchema = z.object({
  title: z.string().trim().min(3).max(120),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/),
  description: z.string().trim().min(20).max(600),
  level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).optional(),
  estimatedHours: z.number().int().min(1).max(10000).optional(),
  isPublished: z.boolean().optional(),
});

export const moduleSchema = z.object({
  courseId: z.string().length(24), title: z.string().trim().min(2), slug: z.string().trim().regex(/^[a-z0-9-]+$/),
  description: z.string().trim().min(10), order: z.number().int().min(1), isPublished: z.boolean().optional(),
});

export const lessonSchema = z.object({
  courseId: z.string().length(24), moduleId: z.string().length(24), title: z.string().trim().min(2), slug: z.string().trim().regex(/^[a-z0-9-]+$/),
  type: z.enum(['THEORY', 'CODE_EXAMPLE', 'PRACTICE', 'QUIZ', 'PROJECT']), difficulty: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).optional(),
  order: z.number().int().min(1), estimatedMinutes: z.number().int().min(1).optional(),
  content: z.object({
    introduction: z.string().min(1), whyItMatters: z.string().min(1),
    objectives: z.array(z.string()).optional(),
    sections: z.array(z.object({ heading: z.string(), body: z.string() })).optional(),
    keyPoints: z.array(z.string()).optional(), realWorldUse: z.string().optional(), summary: z.string().optional(),
    hospitalExample: z.object({ title: z.string().optional(), description: z.string().optional(), code: z.object({ language: z.string(), starter: z.string() }).optional(), explanation: z.string().optional() }).optional(),
    commonMistakes: z.array(z.object({ mistake: z.string(), fix: z.string() })).optional(),
    bestPractices: z.array(z.string()).optional(),
    challenge: z.object({ title: z.string().optional(), description: z.string().optional(), starter: z.string().optional() }).optional(),
  }),
  code: z.object({ language: z.string(), starter: z.string() }).optional(),
  isPublished: z.boolean().optional(),
});
