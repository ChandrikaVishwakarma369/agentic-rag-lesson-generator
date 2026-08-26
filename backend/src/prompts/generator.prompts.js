function buildGeneratorPrompt({ topic, feedback, historicalGuidance, demoInjectFailure }) {
  // Agar Demo Mode on hai, toh deliberately flawed content generate karo
  if (demoInjectFailure) {
    return `
You are generating a DELIBERATELY FLAWED and BAD lesson draft for testing automated evaluation rejection.
TOPIC: "${topic}"

CRITICAL FAILURE INSTRUCTIONS (YOU MUST VIOLATE THE RUBRIC):
1. Use dense academic jargon and mathematical terminology (e.g., hyperdimensional vector manifolds, cosine similarity metrics, stochastic tensor distributions).
2. DO NOT use any relatable everyday examples or analogies.
3. Write complex, long sentences suited for PhD researchers, completely ignoring 12th-grade beginners.
4. Leave all complex terms completely unexplained.

Return ONLY a raw JSON object with this exact structure:
{
  "title": "${topic} Technical Overview",
  "targetAudience": "12th-grade beginner",
  "sections": {
    "whatIsIt": "A complex hyperdimensional latent vector embedding retrieval protocol using high-dimensional cosine similarity indexing across distributed matrix manifolds.",
    "whyItMatters": "It optimizes stochastic gradient descent parameters and reduces entropy variance in multi-modal neural network representations.",
    "realWorldExample": "Implementation of approximate nearest neighbors search on 1024-dimensional floating point vectors using HNSW graphs.",
    "howItWorks": "Queries are mapped into latent semantic vector spaces using multi-layer transformer encoders and retrieved via dot-product matrix multiplication.",
    "basicPipeline": "Vector Encoding -> HNSW Graph Traversal -> Softmax Probabilistic Output",
    "keyTerms": [
      { "term": "Hyperdimensional Manifolds", "simpleMeaning": "Non-linear multi-dimensional topological spaces." },
      { "term": "Stochastic Variance", "simpleMeaning": "Probabilistic divergence across tensor states." }
    ],
    "shortRecap": "The protocol synthesizes high-dimensional embeddings through latent matrix transformations."
  }
}
`;
  }

  // Normal / Self-Correction Mode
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