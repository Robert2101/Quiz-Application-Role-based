// routes/quizRoutes.js or a new file
const express = require('express');
const router = express.Router();
const Question = require('../models/Question'); // adjust path if needed

// GET questions with correct answers by quizCode
router.get('/questions/:quizCode', async (req, res) => {
  try {
    const { quizCode } = req.params;
    const questions = await Question.find({ quizCode });

    res.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

module.exports = router;