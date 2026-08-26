const express = require('express');
const router = express.Router();
const {
  generateLesson,
  getRuns,
  getRunById
} = require('../controllers/lesson.controller');

router.post('/generate', generateLesson);
router.get('/', getRuns);
router.get('/:id', getRunById);

module.exports = router;