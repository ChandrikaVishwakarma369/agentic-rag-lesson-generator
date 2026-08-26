const { RUBRIC_CRITERIA } = require('../config/constants');

function formatMemory(memoryPatterns) {
  if (!memoryPatterns || memoryPatterns.length === 0) {
    return 'No stored failure patterns for this topic yet.';
  }

  return memoryPatterns
    .map(
      (item, index) =>
        `${index + 1}. Criterion: ${item.criterion}\n   Past reason: ${item.reason}`
    )
    .join('\n');
}

function learnerContext() {
  return [
    'The learner is a 12th-grade graduate from India.',
    'The learner has limited English vocabulary and no technical background.',
    'Assume the learner starts from zero and has never heard of AI, RAG, embeddings, or large language models.',
    'Use short sentences and everyday English.',
    'If you must use a technical word, explain it immediately in simple words.',
    'Do not assume prior AI knowledge.',
    'The lesson must be standalone. A reader should understand it without any other material.',
  ].join('\n');
}

function buildGeneratePrompt({ topic, memoryPatterns }) {
  return `You are a patient teacher writing a standalone beginner lesson.

TOPIC: ${topic}

LEARNER:
${learnerContext()}

PERSISTENT FEEDBACK MEMORY (mistakes from earlier runs on this same topic — do not repeat them):
${formatMemory(memoryPatterns)}

Write a complete lesson that covers:
1. What the topic is (for "Introduction to RAG", explain what RAG is).
2. Why it is useful.
3. One simple real-world example a student in India can picture (for example, a school library, exam notes, or asking a shopkeeper).
4. How it works, step by step, without skipping.
5. The basic pipeline as a clear sequence of steps.
6. Key terms, each with a simple meaning.
7. A short recap.

Teaching rules:
- Start from zero.
- Keep a logical teaching flow: introduce, motivate, example, mechanism, pipeline, terms, recap.
- Accuracy matters. Do not invent false claims.
- RAG means Retrieval-Augmented Generation: first find relevant notes/facts, then use them to write a better answer.
- Never use unexplained jargon.

Return JSON only, matching the required schema.`;
}

function buildRegeneratePrompt({
  topic,
  previousLesson,
  failedCriteria,
  rejectionHistory,
  memoryPatterns,
}) {
  const failedBlock = failedCriteria
    .map((item) => `- ${item.criterion}: ${item.reason}`)
    .join('\n');

  const historyBlock =
    rejectionHistory && rejectionHistory.length
      ? JSON.stringify(rejectionHistory, null, 2)
      : 'None';

  return `You are revising a lesson that failed a strict checklist. Do not ignore the feedback.

TOPIC: ${topic}

LEARNER:
${learnerContext()}

PREVIOUS LESSON JSON:
${JSON.stringify(previousLesson, null, 2)}

FAILED CHECKPOINTS YOU MUST FIX:
${failedBlock}

EARLIER REJECTION HISTORY FOR THIS RUN:
${historyBlock}

PERSISTENT FEEDBACK MEMORY FROM PAST RUNS:
${formatMemory(memoryPatterns)}

Revision rules:
- Keep the parts that already worked.
- Specifically fix every failed criterion listed above.
- Do not blindly rewrite from scratch.
- Do not reintroduce past mistakes.
- Keep simple English for a 12th-grade graduate from India with no technical background.

Return the full revised lesson as JSON matching the required schema.`;
}

function buildEvaluatePrompt({ topic, lesson }) {
  const criteriaList = RUBRIC_CRITERIA.map((name, i) => `${i + 1}. ${name}`).join('\n');

  return `You are a strict examiner, not a coach. Your job is to PASS or FAIL each checkpoint. Do not be kind. If you are unsure, FAIL.

TOPIC: ${topic}

LEARNER EXPECTATION:
${learnerContext()}

LESSON JSON:
${JSON.stringify(lesson, null, 2)}

MANDATORY CHECKPOINTS (evaluate all ${RUBRIC_CRITERIA.length}):
${criteriaList}

How to judge:
1. Accuracy & Grounding — facts about the topic are correct; no invented nonsense.
2. Beginner-Friendly Language — simple English; a 12th-grade graduate in India with limited vocabulary can follow it.
3. Teaches Through Example — a concrete real-world example is used to teach, not only abstract talk.
4. No Unexplained Jargon — every technical word is explained in plain language, or the word is not used.
5. Key Concept Coverage — for RAG: what it is, why it helps, how it works, and the basic retrieve-then-generate pipeline are all present.
6. Coherent Teaching Flow — order makes sense for a first-time learner.
7. Standalone Completeness — the lesson can be read alone; it does not say "as you already know" about AI.

Rules:
- Each criterion status must be exactly PASS or FAIL.
- Give a specific reason for every criterion. Vague praise is not allowed.
- overall must be FAIL if even one criterion is FAIL.
- Do not use numeric scores to decide pass/fail.

Return JSON only.`;
}

module.exports = {
  buildGeneratePrompt,
  buildRegeneratePrompt,
  buildEvaluatePrompt,
};
