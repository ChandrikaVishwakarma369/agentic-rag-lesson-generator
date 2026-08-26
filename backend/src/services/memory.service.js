const LessonRun = require('../models/LessonRun');
const { RUN_STATUS } = require('../config/constants');

class MemoryService {
  static async getHistoricalGuidance(topic) {
    const pastRuns = await LessonRun.find({
      topic: new RegExp(`^${topic.trim()}$`, 'i'),
      status: { $in: [RUN_STATUS.PASSED, RUN_STATUS.FAILED] }
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    const failureCounts = {};
    const improvementsSet = new Set();

    pastRuns.forEach((run) => {
      run.attempts?.forEach((attempt) => {
        if (attempt.evaluation?.status === 'FAIL') {
          attempt.evaluation.checks?.forEach((chk) => {
            if (chk.status === 'FAIL') {
              failureCounts[chk.criterion] = (failureCounts[chk.criterion] || 0) + 1;
            }
          });
          attempt.evaluation.improvements?.forEach((imp) => improvementsSet.add(imp));
        }
      });
    });

    const guidance = [];
    Object.entries(failureCounts).forEach(([criterion, count]) => {
      if (count >= 2) {
        guidance.push(`Past runs frequently failed on "${criterion}". Pay strict attention to this.`);
      }
    });

    return guidance;
  }
}

module.exports = MemoryService;