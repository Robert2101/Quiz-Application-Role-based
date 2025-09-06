// models/Feedback.js
const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  quizId: {
    type: String,
    required: true
  },
  studentId: {
    type: String, // 🔧 fixed: was 'string'
    required: true
  },
  feedbackText: {
    type: String,
    required: true
  },
  submittedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Feedback", feedbackSchema); // 🔧 name should be PascalCase and singular