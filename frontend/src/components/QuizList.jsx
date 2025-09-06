import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AdminNav from './AdminNav';
import './css/QuizList.css';

function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get('http://localhost:9000/quiz/quizzes');
        setQuizzes(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []);

  const handleDelete = async (quizCode) => {
    try {
      // Ensure the quizCode is passed as a string (if it's a number, it will be converted)
      await axios.delete(`http://localhost:9000/quiz/delete-quiz/${quizCode.toString()}`);
      setQuizzes((prev) => prev.filter((quiz) => quiz.quizCode !== quizCode));
    } catch (err) {
      console.error('Error deleting quiz:', err);
    }
  };

  return (
    <div className="quiz-list-container">
      <AdminNav />
      <div className="quiz-list-content">
        <div className="quiz-list-header">
          <h1>Your Quiz Collection</h1>
          <p>Manage and organize all your quizzes in one place</p>
        </div>

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading quizzes...</p>
          </div>
        ) : (
          <div className="quiz-table-container">
            <table className="quiz-table">
              <thead>
                <tr>
                  <th>Quiz Code</th>
                  <th>Quiz Title</th>
                  <th>Questions</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {quizzes.map((quiz) => (
                  <tr key={quiz._id} className="quiz-row">
                    <td>
                      <span className="quiz-code">{quiz.quizCode}</span>
                    </td>
                    <td>
                      <span className="quiz-title">{quiz.title}</span>
                    </td>
                    <td>
                      <span className="question-count">
                        {quiz.questions.length}
                        <i className="fas fa-question-circle"></i>
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <Link
                          to={`/quizcode/questions/${quiz.quizCode}`}
                          className="view-questions-btn"
                        >
                          <i className="fas fa-eye"></i> View
                        </Link>
                        <button
                          className="delete-quiz-btn"
                          onClick={() => handleDelete(quiz.quizCode)}
                        >
                          <i className="fas fa-trash"></i> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizList;

