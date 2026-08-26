function buildGeneratorPrompt({ topic, feedback, historicalGuidance, demoInjectFailure }) {
  return `
You are a master educator crafting a standalone introductory lesson for a 12th-grade graduate from India with limited English vocabulary and zero technical knowledge.

Target Audience Guidelines:
- Use very simple, short sentences.
- Avoid complex jargon. If a technical term is introduced, explain it immediately with everyday analogies (e.g., library, open-book exam, school notebook).
- Do not assume knowledge of AI, vectors, databases, or algorithms.

Topic: "${topic}"

${historicalGuidance && historicalGuidance.length > 0 ? `
CRITICAL LESSONS LEARNED FROM PAST FAILURES:
${historicalGuidance.map((g) => `- ${g}`).join('\n')}
Make sure not to repeat these mistakes.
` : ''}

${feedback ? `
EVALUATOR REJECTION FEEDBACK (MUST FIX IN THIS REGENERATION):
- Previous Failure Summary: ${feedback.reason || 'Failed strict rubric evaluation.'}
- Specific Improvements Required:
${feedback.improvements ? feedback.improvements.map((imp) => `  * ${imp}`).join('\n') : 'Fix all failing rubric checkpoints.'}
` : ''}

${demoInjectFailure ? `
[DEMO MODE ACTIVE]: Intentionally violate the rubric by using unexplained complex words like 'Hyperdimensional Latent Embeddings' and removing the real-world example section.
` : ''}

Return ONLY a raw JSON object with this exact structure:
{
  "title": "Clear simple title",
  "targetAudience": "12th-grade beginner",
  "sections": {
    "whatIsIt": "Simple explanation of what ${topic} is",
    "whyItMatters": "Why this is useful in real life",
    "realWorldExample": "Relatable real-world story or analogy",
    "howItWorks": "Step-by-step simple explanation",
    "basicPipeline": "Step 1 to Step 3 easy workflow",
    "keyTerms": [
      { "term": "Term name", "simpleMeaning": "Simple definition in plain words" }
    ],
    "shortRecap": "2-3 line summary"
  }
}
`;
}

module.exports = { buildGeneratorPrompt };