const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({ text: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctOption: [{ type: String, required: true }], // Now supports multiple correct answers
  quizCode: { type: Number, required: true },
  explanation: { type: String },
}, {
  collection: 'questions'
});

module.exports = mongoose.model('questionSchema', questionSchema);