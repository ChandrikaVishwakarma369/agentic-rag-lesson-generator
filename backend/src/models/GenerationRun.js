const mongoose = require('mongoose');
const { RUN_STATUS } = require('../config/constants');

const keyTermSchema = new mongoose.Schema(
  {
    term: { type: String, required: true },
    simpleMeaning: { type: String, required: true },
  },
  { _id: false }
);

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    topic: { type: String, required: true },
    introduction: { type: String, required: true },
    whatItIs: { type: String, required: true },
    whyWeNeedIt: { type: String, required: true },
    simpleExample: { type: String, required: true },
    howItWorks: { type: String, required: true },
    basicPipeline: { type: String, required: true },
    keyTerms: { type: [keyTermSchema], default: [] },
    recap: { type: String, required: true },
  },
  { _id: false }
);

const rubricItemSchema = new mongoose.Schema(
  {
    criterion: { type: String, required: true },
    status: { type: String, enum: ['PASS', 'FAIL'], required: true },
    reason: { type: String, required: true },
  },
  { _id: false }
);

const evaluationSchema = new mongoose.Schema(
  {
    overall: { type: String, enum: ['PASS', 'FAIL'], required: true },
    summary: { type: String, required: true },
    rubric: { type: [rubricItemSchema], default: [] },
  },
  { _id: false }
);

const rejectionLogSchema = new mongoose.Schema(
  {
    attempt: { type: Number, required: true },
    status: { type: String, default: 'REJECTED' },
    failures: [
      {
        criterion: { type: String, required: true },
        reason: { type: String, required: true },
        _id: false,
      },
    ],
    changesRequested: { type: [String], default: [] },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const attemptSchema = new mongoose.Schema(
  {
    attemptNumber: { type: Number, required: true },
    lesson: { type: lessonSchema, required: true },
    evaluation: { type: evaluationSchema, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const memoryPatternSchema = new mongoose.Schema(
  {
    sourceRunId: { type: mongoose.Schema.Types.ObjectId, ref: 'GenerationRun' },
    criterion: { type: String, required: true },
    reason: { type: String, required: true },
  },
  { _id: false }
);

const generationRunSchema = new mongoose.Schema(
  {
    topic: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: Object.values(RUN_STATUS),
      default: RUN_STATUS.IN_PROGRESS,
    },
    attempts: { type: [attemptSchema], default: [] },
    rejectionLog: { type: [rejectionLogSchema], default: [] },
    finalLesson: { type: lessonSchema, default: undefined },
    finalEvaluation: { type: evaluationSchema, default: undefined },
    historicalMemoryUsed: { type: [memoryPatternSchema], default: [] },
    error: { type: String, default: undefined },
  },
  {
    timestamps: true,
    collection: 'generation_runs',
  }
);

generationRunSchema.index({ topic: 1, createdAt: -1 });

module.exports = mongoose.model('GenerationRun', generationRunSchema);
