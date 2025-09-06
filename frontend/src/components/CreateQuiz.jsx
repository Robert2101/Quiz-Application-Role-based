import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminNav from './AdminNav';
import './css/CreateQuiz.css';

export default function CreateQuiz() {
  const [title, setTitle] = useState('');
  const [quizCode, setQuizCode] = useState('');
  const [time, setTime] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const quizData = {
      title,
      quizCode,
    };

    if (time) {
      quizData.time = time;
    }

    try {
      const res = await axios.post('http://localhost:9000/quiz/create-quiz', quizData);
      alert('Quiz created successfully');
      console.log(res.data.msg);
      navigate(`/admin-dashboard/`);
    } catch (err) {
      console.error(err);
      alert('Failed to create quiz');
    }
  };

  return (
    <div className="create-quiz-container">
      <AdminNav />
      <div className="quiz-form-wrapper">
        <div className="quiz-form-header">
          <h2>Create New Quiz</h2>
          <p>Fill in the details to create an engaging quiz for your students</p>
        </div>
        <form onSubmit={handleSubmit} className="quiz-creation-form">
          <div className="form-group">
            <label>
              <i className="fas fa-heading"></i> Quiz Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter quiz title"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <i className="fas fa-barcode"></i> Quiz Code
            </label>
            <input
              type="number"
              value={quizCode}
              onChange={(e) => setQuizCode(e.target.value)}
              placeholder="Enter unique code"
              required
            />
          </div>

          

          <button type="submit" className="create-quiz-btn">
            <i className="fas fa-plus-circle"></i> Create Quiz
          </button>
        </form>
      </div>
    </div>
  );
}