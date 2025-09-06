const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Result = require('../models/Result');
const Quiz = require('../models/Quiz');

router.get('/profile/:id', async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await User.findById(userId).select('-password');

    if (!user) return res.status(404).json({ msg: 'User not found' });

    // Get all results
    const results = await Result.find({ student: userId }).sort('-score');

    // Manually fetch quiz details based on quizCode
    const detailedResults = await Promise.all(
      results.map(async (result) => {
        const quizDetails = await Quiz.findOne({ quizCode: result.quiz });
        return {
          ...result.toObject(), // convert Mongoose doc to plain object
          quiz: quizDetails // attach actual quiz details
        };
      })
    );

    return res.json({ user, results: detailedResults });
  } catch (err) {
    console.error('Profile Fetch Error:', err.message);
    return res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;