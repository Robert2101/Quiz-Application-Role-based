const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 9000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./controllers/Auth');
const quizRoutes = require('./controllers/Quiz');
const resultRoutes = require('./controllers/Result');
const userRoutes = require('./controllers/user');
const feedbackRoutes = require("./controllers/feedback");
const Review = require('./controllers/review');
app.use('/api', Review);

app.use("/api/feedback", feedbackRoutes);
app.use('/auth', authRoutes);
app.use('/quiz', quizRoutes);
app.use('/result', resultRoutes);
app.use('/api/user',userRoutes);

// MongoDB Connection
mongoose.set('strictQuery', true);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1); // Exit the app if DB fails
  }
};

// Start Server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
}); 