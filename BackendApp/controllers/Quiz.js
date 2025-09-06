const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const Result = require('../models/Result'); // 🔁 Adjust the path if needed
const Feedback = require('../models/Feedback'); // 🔁 Adjust the path if needed

// ✅ Create Quiz
router.post('/create-quiz', async (req, res) => {
  const { title, quizCode, time } = req.body;

  if (!title || !quizCode) {
    return res.status(400).json({ msg: 'Title and Quiz Code are required.' });
  }

  try {
    const existingQuiz = await Quiz.findOne({ quizCode });
    if (existingQuiz) {
      return res.status(400).json({ msg: 'Quiz code already exists. Please choose a different code.' });
    }

    const quizData = { title, quizCode };
    if (time !== undefined) {
      quizData.time = time;
    }

    const newQuiz = new Quiz(quizData);
    await newQuiz.save();

    res.status(201).json({ msg: 'Quiz created successfully', quiz: newQuiz });
  } catch (err) {
    console.error('Create Quiz Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// ✅ Add Question
router.post('/add-question', async (req, res) => {
  const { text, description, options, correctOption, quizCode } = req.body;

  // Validate that correctOption is either a string or a non-empty array
  if (
    !text || 
    !options || 
    !(Array.isArray(correctOption) || typeof correctOption === 'string') || 
    (Array.isArray(correctOption) && correctOption.length === 0) ||
    (typeof correctOption === 'string' && correctOption === '') ||
    !quizCode
  ) {
    return res.status(400).json({ msg: 'All fields are required and correctOption must be a string or array.' });
  }

  try {
    const newQuestion = new Question({
      text,
      description,
      options,
      correctOption: Array.isArray(correctOption) ? correctOption : [correctOption], // Store as an array
      quizCode
    });

    await newQuestion.save();

    const quiz = await Quiz.findOneAndUpdate(
      { quizCode },
      { $push: { questions: newQuestion._id } },
      { new: true }
    );

    if (!quiz) {
      return res.status(404).json({ msg: 'Quiz not found' });
    }

    res.status(201).json({ msg: 'Question added successfully', quiz });
  } catch (err) {
    console.error('Add Question Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});
// ✅ Get Quiz by quizCode
router.get('/quiz/:quizCode', async (req, res) => {
  try {
    const quiz = await Quiz.findOne({ quizCode: req.params.quizCode }).populate('questions');
    if (!quiz) return res.status(404).json({ msg: 'Quiz not found' });

    res.status(200).json(quiz);
  } catch (err) {
    console.error('Get Quiz Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// ✅ Get All Quizzes (Admin)
router.get('/quizzes', async (_req, res) => {
  try {
    const quizzes = await Quiz.find()
      .populate('questions') // if you have referenced questions
      .sort({ createdAt: -1 }); // most recent first

    res.status(200).json(quizzes);
  } catch (err) {
    console.error('Get All Quizzes Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});


// ✅ Get Questions by quizCode
router.get('/questions/:quizCode', async (req, res) => {
  try {
    const quiz = await Quiz.findOne({ quizCode: req.params.quizCode });

    if (!quiz) {
      return res.status(404).json({ msg: 'Quiz not found' });
    }

    const questions = await Question.find({ quizCode: req.params.quizCode });

    res.status(200).json({
      questions: questions,
      time: quiz.time || null  // return null if no time set
    });
  } catch (err) {
    console.error('Get Questions Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// ✅ Delete Question
router.delete('/question/:id', async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) return res.status(404).json({ msg: 'Question not found' });

    await Quiz.findOneAndUpdate(
      { quizCode: question.quizCode },
      { $pull: { questions: question._id } }
    );

    res.status(200).json({ msg: 'Question deleted successfully' });
  } catch (err) {
    console.error('Delete Question Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// ✅ Delete Quiz by quizCode
router.delete('/delete-quiz/:quizCode', async (req, res) => {
  const quizCode = req.params.quizCode; // keep it string for consistency
  console.log('🔍 Received DELETE request for quizCode:', quizCode);

  try {
    const quiz = await Quiz.findOneAndDelete({ quizCode });
    console.log('📄 Quiz document found and deleted:', quiz);

    if (!quiz) {
      console.warn('⚠️ Quiz not found with code:', quizCode);
      return res.status(404).json({ msg: 'Quiz not found' });
    }

    const qResult = await Question.deleteMany({ quizCode });
    console.log('🗑️ Questions deleted:', qResult.deletedCount);

    const rResult = await Result.deleteMany({ quiz: quiz.quizCode }); // assuming Result has field `quiz` as quizCode
    console.log('🗑️ Results deleted:', rResult.deletedCount);

    const fResult = await Feedback.deleteMany({ quizId: quiz.quizCode }); // Feedback uses quizId field
    console.log('🗑️ Feedbacks deleted:', fResult.deletedCount);

    res.status(200).json({ msg: 'Quiz and all associated data deleted successfully' });
  } catch (err) {
    console.error('❌ Delete Quiz Error:', err.message);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});
module.exports = router;