const DEFAULT_TOPIC = 'Introduction to RAG';
const MAX_RETRIES = 2;
const MAX_ATTEMPTS = MAX_RETRIES + 1;

const RUBRIC_CRITERIA = [
  'Accuracy & Grounding',
  'Beginner-Friendly Language',
  'Teaches Through Example',
  'No Unexplained Jargon',
  'Key Concept Coverage',
  'Coherent Teaching Flow',
  'Standalone Completeness',
];

const RUN_STATUS = {
  IN_PROGRESS: 'IN_PROGRESS',
  PASSED: 'PASSED',
  FAILED: 'FAILED',
};

const DEFAULT_GEMINI_MODEL = 'gemini-3.6-flash';
const GEMINI_TIMEOUT_MS = 120000;

module.exports = {
  DEFAULT_TOPIC,
  MAX_RETRIES,
  MAX_ATTEMPTS,
  RUBRIC_CRITERIA,
  RUN_STATUS,
  DEFAULT_GEMINI_MODEL,
  GEMINI_TIMEOUT_MS,
};
