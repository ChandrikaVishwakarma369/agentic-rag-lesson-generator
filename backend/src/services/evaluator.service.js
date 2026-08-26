const { generateStructuredJson } = require('./gemini.service');
const { buildEvaluatorPrompt } = require('../prompts/evaluator.prompts');
const { EvaluationSchema } = require('../validators/lesson.validator');

class EvaluatorService {
  static async evaluateLesson({ topic, lesson }) {
    const prompt = buildEvaluatorPrompt({ topic, lessonJson: lesson });
    const rawEvaluation = await generateStructuredJson(prompt);
    const parsed = EvaluationSchema.parse(rawEvaluation);

    const hasFailCheck = parsed.checks.some((c) => c.status === 'FAIL');
    if (hasFailCheck) {
      parsed.status = 'FAIL';
    }

    return parsed;
  }
}

module.exports = EvaluatorService;