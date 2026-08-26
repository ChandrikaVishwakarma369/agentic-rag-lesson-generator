const GeneratorService = require('./generator.service');
const EvaluatorService = require('./evaluator.service');
const MemoryService = require('./memory.service');
const LessonRun = require('../models/LessonRun');
const { MAX_RETRIES, RUN_STATUS } = require('../config/constants');

class OrchestratorService {
  static async executeWorkflow({ topic, demoInjectFailure = false }) {
    const historicalGuidance = await MemoryService.getHistoricalGuidance(topic);

    const runDoc = new LessonRun({
      topic,
      status: RUN_STATUS.IN_PROGRESS,
      historicalFeedbackUsed: historicalGuidance,
      attempts: []
    });
    await runDoc.save();

    let currentAttempt = 1;
    let isPassed = false;
    let latestLesson = null;
    let latestEvaluation = null;
    let feedbackForNextAttempt = null;
    const rejectionLog = [];

    const totalAllowedAttempts = MAX_RETRIES + 1; // Attempt 1 + 2 retries = 3

    while (currentAttempt <= totalAllowedAttempts && !isPassed) {
      const injectFailure = demoInjectFailure && currentAttempt === 1;

      latestLesson = await GeneratorService.generateLesson({
        topic,
        feedback: feedbackForNextAttempt,
        historicalGuidance,
        demoInjectFailure: injectFailure
      });

      latestEvaluation = await EvaluatorService.evaluateLesson({
        topic,
        lesson: latestLesson
      });

      if (latestEvaluation.status === 'PASS') {
        isPassed = true;
        runDoc.attempts.push({
          attemptNumber: currentAttempt,
          lesson: latestLesson,
          evaluation: latestEvaluation
        });
        break;
      }

      // Record Rejection
      const failedChecks = latestEvaluation.checks.filter((c) => c.status === 'FAIL');
      const rejectionEntry = {
        attempt: currentAttempt,
        status: 'REJECTED',
        failures: failedChecks,
        changesRequested: latestEvaluation.improvements
      };
      rejectionLog.push(rejectionEntry);

      runDoc.attempts.push({
        attemptNumber: currentAttempt,
        lesson: latestLesson,
        evaluation: latestEvaluation,
        rejectionReason: failedChecks.map((f) => `${f.criterion}: ${f.reason}`).join(' | '),
        changesRequested: latestEvaluation.improvements
      });

      feedbackForNextAttempt = {
        reason: failedChecks.map((f) => f.reason).join(' '),
        improvements: latestEvaluation.improvements
      };

      currentAttempt++;
    }

    runDoc.totalAttempts = runDoc.attempts.length;
    runDoc.status = isPassed ? RUN_STATUS.PASSED : RUN_STATUS.FAILED;
    runDoc.finalLesson = latestLesson;
    runDoc.finalEvaluation = latestEvaluation;
    await runDoc.save();

    return {
      runId: runDoc._id,
      topic,
      status: runDoc.status,
      passed: isPassed,
      totalAttempts: runDoc.totalAttempts,
      lesson: runDoc.finalLesson,
      evaluation: runDoc.finalEvaluation,
      rejectionLog,
      historicalGuidance
    };
  }
}

module.exports = OrchestratorService;