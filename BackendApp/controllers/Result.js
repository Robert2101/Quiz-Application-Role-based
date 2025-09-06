const express = require('express');
const router = express.Router();
const Result = require('../models/Result');
const User = require('../models/User');
const Question = require('../models/Question');

function arraysEqualIgnoreOrder(a, b) {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((val, index) => val === sortedB[index]);
}

// ✅ Record a Result
router.post('/record-result', async (req, res) => {
  const { student, quiz, answers } = req.body;

  if (!student || !quiz || !Array.isArray(answers)) {
    return res.status(400).json({ msg: 'Student, quiz, and answers array are required.' });
  }

  try {
    console.log("Incoming Request Body:", req.body);
    
    const questions = await Question.find({ quizCode: quiz });

    let score = 0;
    
    answers.forEach((ans) => {
      const question = questions.find(q => q._id.toString() === ans.questionId);
      
      if (question && Array.isArray(ans.selectedOptions)) {
        if (arraysEqualIgnoreOrder(ans.selectedOptions, question.correctOption)) {
          score += 10;
        }
      }
    });

    let result = await Result.findOne({ student, quiz });

    if (result) {
      result.score = score;
      result.status = 'attempted';
    } else {
      result = new Result({ student, quiz, score, status: 'attempted' });
    }

    await result.save();

    res.status(201).json({ msg: 'Result recorded successfully', result });
  } catch (err) {
    console.error('Record Result Error:', err.message);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});
// ✅ Get All Results
router.get('/results', async (_req, res) => {
  try {
    const results = await Result.find().populate('student', 'name');
    res.status(200).json(results);
  } catch (err) {
    console.error('Get All Results Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// ✅ Get Results by Quiz Code
router.get('/results/:quizCode', async (req, res) => {
  const { quizCode } = req.params;

  try {
    const results = await Result.find({ quiz: quizCode }).populate('student', 'name');

    if (results.length === 0) {
      return res.status(404).json({ msg: 'No results found for this quiz.' });
    }

    res.status(200).json(results);
  } catch (err) {
    console.error('Get Quiz Results Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// ✅ Get Results for a Specific Student
router.get('/user-results/:studentId', async (req, res) => {
  const { studentId } = req.params;

  try {
    const results = await Result.find({ student: studentId }).populate('quiz', 'title');

    if (results.length === 0) {
      return res.status(404).json({ msg: 'No results found for this student.' });
    }

    res.status(200).json(results);
  } catch (err) {
    console.error('Get User Results Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;