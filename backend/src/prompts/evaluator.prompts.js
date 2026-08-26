const { RUBRIC_CRITERIA } = require('../config/constants');

function buildEvaluatorPrompt({ topic, lessonJson }) {
  return `
You are a strict evaluation agent. Your job is to judge whether the generated lesson is 100% suitable for a 12th-grade graduate with limited English vocabulary and zero tech background.

Topic: "${topic}"

Lesson Content to Evaluate:
${JSON.stringify(lessonJson, null, 2)}

Mandatory Checkpoints (Evaluate each independently as PASS or FAIL only):
${RUBRIC_CRITERIA.map((c, i) => `${i + 1}. ${c}`).join('\n')}

Rules:
1. Accuracy & Grounding: The information must be factually correct.
2. Beginner-Friendly Language: Short sentences, simple English.
3. Teaches Through Example: Contains a relatable real-world analogy.
4. No Unexplained Jargon: Any complex term must be explained immediately.
5. Key Concept Coverage: Core idea of the topic is accurately addressed.
6. Coherent Teaching Flow: Smooth progression from basic to complete concept.
7. Standalone Completeness: Self-contained without prerequisite reading.

Overall status is "PASS" ONLY if ALL 7 checkpoints are "PASS". If even one fails, overall status must be "FAIL".
For each FAIL, provide a concrete reason and actionable improvement instructions.

Return ONLY a raw JSON object matching:
{
  "status": "PASS" | "FAIL",
  "checks": [
    {
      "criterion": "Exact criterion name from the 7 listed above",
      "status": "PASS" | "FAIL",
      "reason": "Clear explanation of why it passed or failed"
    }
  ],
  "improvements": [
    "Specific instruction for the generator to fix"
  ]
}
`;
}

module.exports = { buildEvaluatorPrompt };