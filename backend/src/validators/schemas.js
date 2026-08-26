const { z } = require('zod');

const keyTermSchema = z.object({
  term: z.string().min(1),
  simpleMeaning: z.string().min(1),
});

const lessonSchema = z.object({
  title: z.string().min(1),
  topic: z.string().min(1),
  introduction: z.string().min(1),
  whatItIs: z.string().min(1),
  whyWeNeedIt: z.string().min(1),
  simpleExample: z.string().min(1),
  howItWorks: z.string().min(1),
  basicPipeline: z.string().min(1),
  keyTerms: z.array(keyTermSchema).min(1),
  recap: z.string().min(1),
});

const rubricResultSchema = z.object({
  criterion: z.string().min(1),
  status: z.enum(['PASS', 'FAIL']),
  reason: z.string().min(1),
});

const evaluationResultSchema = z.object({
  overall: z.enum(['PASS', 'FAIL']),
  summary: z.string().min(1),
  rubric: z.array(rubricResultSchema).min(1),
});

const rejectionFailureSchema = z.object({
  criterion: z.string().min(1),
  reason: z.string().min(1),
});

const rejectionLogSchema = z.object({
  attempt: z.number().int().positive(),
  status: z.literal('REJECTED'),
  failures: z.array(rejectionFailureSchema).min(1),
  changesRequested: z.array(z.string().min(1)).min(1),
  timestamp: z.coerce.date(),
});

const generationResultSchema = z.object({
  runId: z.string().min(1),
  topic: z.string().min(1),
  status: z.enum(['PASSED', 'FAILED']),
  attempts: z.number().int().positive(),
  lesson: lessonSchema,
  evaluation: evaluationResultSchema,
  rejectionLog: z.array(rejectionLogSchema),
});

const generateLessonRequestSchema = z.object({
  topic: z.string().trim().min(1).max(200).optional(),
});

module.exports = {
  keyTermSchema,
  lessonSchema,
  rubricResultSchema,
  evaluationResultSchema,
  rejectionLogSchema,
  generationResultSchema,
  generateLessonRequestSchema,
};
