const { generateStructuredJson } = require('./gemini.service');
const { buildGeneratorPrompt } = require('../prompts/generator.prompts');
const { LessonContentSchema } = require('../validators/lesson.validator');

class GeneratorService {
  static async generateLesson({ topic, feedback = null, historicalGuidance = [], demoInjectFailure = false }) {
    const prompt = buildGeneratorPrompt({ topic, feedback, historicalGuidance, demoInjectFailure });
    const rawData = await generateStructuredJson(prompt);
    return LessonContentSchema.parse(rawData);
  }
}

module.exports = GeneratorService;