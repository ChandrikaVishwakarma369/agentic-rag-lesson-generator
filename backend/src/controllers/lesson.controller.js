const OrchestratorService = require('../services/orchestrator.service');
const LessonRun = require('../models/LessonRun');
const { GenerateLessonInputSchema } = require('../validators/lesson.validator');
async function generateLesson(req, res, next) {
  try {
    const validatedInput = GenerateLessonInputSchema.parse(req.body);

    const shouldInjectFailure = Boolean(
      validatedInput.demoInjectFailure || validatedInput.demoMode
    );

    const result = await OrchestratorService.executeWorkflow({
      topic: validatedInput.topic,
      demoInjectFailure: shouldInjectFailure
    });

    return res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    return next(error);
  }
}

async function getRuns(req, res, next) {
  try {
    const runs = await LessonRun.find().sort({ createdAt: -1 }).limit(20);
    return res.status(200).json({
      success: true,
      count: runs.length,
      data: runs
    });
  } catch (error) {
    return next(error);
  }
}

async function getRunById(req, res, next) {
  try {
    const run = await LessonRun.findById(req.params.id);
    if (!run) {
      return res.status(404).json({ success: false, message: 'Run not found' });
    }
    return res.status(200).json({
      success: true,
      data: run
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  generateLesson,
  getRuns,
  getRunById
};