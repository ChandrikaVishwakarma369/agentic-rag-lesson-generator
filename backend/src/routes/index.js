const express = require('express');
const router = express.Router();

// Agar tumhari file ka naam lesson.routes.js hai toh:
const lessonRoutes = require('./lesson.routes.js');
// (Agar lessonRoutes.js hai toh require('./lessonRoutes') likhna)

router.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is running' });
});

router.use('/lessons', lessonRoutes);

module.exports = router;