const mongoose = require('mongoose');
const { RUN_STATUS } = require('../config/constants');

const RubricCheckSchema = new mongoose.Schema({
  criterion: { type: String, required: true },
  status: { type: String, enum: ['PASS', 'FAIL'], required: true },
  reason: { type: String, required: true }
}, { _id: false });

const AttemptSchema = new mongoose.Schema({
  attemptNumber: { type: Number, required: true },
  lesson: { type: mongoose.Schema.Types.Mixed, required: true },
  evaluation: {
    status: { type: String, enum: ['PASS', 'FAIL'], required: true },
    checks: [RubricCheckSchema],
    improvements: [String]
  },
  rejectionReason: String,
  changesRequested: [String],
  timestamp: { type: Date, default: Date.now }
}, { _id: false });

const LessonRunSchema = new mongoose.Schema({
  topic: { type: String, required: true, index: true },
  status: { 
    type: String, 
    enum: [RUN_STATUS.IN_PROGRESS, RUN_STATUS.PASSED, RUN_STATUS.FAILED], 
    default: RUN_STATUS.IN_PROGRESS 
  },
  totalAttempts: { type: Number, default: 0 },
  attempts: [AttemptSchema],
  finalLesson: { type: mongoose.Schema.Types.Mixed },
  finalEvaluation: { type: mongoose.Schema.Types.Mixed },
  historicalFeedbackUsed: [String]
}, { timestamps: true });

module.exports = mongoose.model('LessonRun', LessonRunSchema);