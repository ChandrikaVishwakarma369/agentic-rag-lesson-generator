const { z } = require('zod');
const { RUBRIC_CRITERIA } = require('../config/constants');

const RubricItemSchema = z.object({
  criterion: z.enum(RUBRIC_CRITERIA),
  status: z.enum(['PASS', 'FAIL']),
  reason: z.string().min(1, 'Reason is required')
});

const EvaluationSchema = z.object({
  status: z.enum(['PASS', 'FAIL']),
  checks: z.array(RubricItemSchema).length(RUBRIC_CRITERIA.length),
  improvements: z.array(z.string())
});

const LessonContentSchema = z.object({
  title: z.string().min(1),
  targetAudience: z.string().default('12th-grade graduate with no technical background'),
  sections: z.object({
    whatIsIt: z.string().min(10),
    whyItMatters: z.string().min(10),
    realWorldExample: z.string().min(10),
    howItWorks: z.string().min(10),
    basicPipeline: z.string().min(10),
    keyTerms: z.array(z.object({
      term: z.string(),
      simpleMeaning: z.string()
    })).min(1),
    shortRecap: z.string().min(10)
  })
});

const GenerateLessonInputSchema = z.object({
  topic: z.string().trim().min(2, 'Topic must be at least 2 characters').default('Introduction to RAG'),
  demoInjectFailure: z.boolean().optional().default(false),
  demoMode: z.boolean().optional().default(false)
});

module.exports = {
  RubricItemSchema,
  EvaluationSchema,
  LessonContentSchema,
  GenerateLessonInputSchema
};