import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import StudentNav from './StudentNav';
import './css/StudentDashboard.css';

export default function StudentDashboard() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState('');

  const [loadingUser, setLoadingUser] = useState(true);
  const [loadingQuizzes, setLoadingQuizzes] = useState(true);

  const [userError, setUserError] = useState('');
  const [quizError, setQuizError] = useState('');

  useEffect(() => {
    const ctl = new AbortController();
    axios
      .get(`http://localhost:9000/auth/user/${id}`, { signal: ctl.signal })
      .then(res => {
        setUser(res.data);
        setUserError('');
      })
      .catch(err => {
        if (!axios.isCancel(err)) {
          console.error(err);
          setUserError('Failed to load user data.');
        }
      })
      .finally(() => setLoadingUser(false));
    return () => ctl.abort();
  }, [id]);

  useEffect(() => {
    const ctl = new AbortController();
    axios
      .get('http://localhost:9000/quiz/quizzes', { signal: ctl.signal })
      .then(res => {
        setQuizzes(res.data);
        setQuizError('');
      })
      .catch(err => {
        if (!axios.isCancel(err)) {
          console.error(err);
          setQuizError('Failed to load quizzes.');
        }
      })
      .finally(() => setLoadingQuizzes(false));
    return () => ctl.abort();
  }, []);

  const handleTakeQuiz = () => {
    if (!selectedQuiz) {
    }
    navigate(`/take-quiz/${id}/${selectedQuiz}`);
  };
  const goToPractice = () => {
    navigate(`/practice/${id}`);
  };

  const goToProfile = () => {
    alert(`Navigating to profile: ${id}`);
    navigate(`/profile/${id}`);
  };

  return (
    <div className="student-dashboard">
      <StudentNav userId={id} />

      <div className="dashboard-container">
        <div className="dashboard-header">
          {loadingUser ? (
            <div className="loading-spinner" />
          ) : userError ? (
            <div className="error-message">{userError}</div>
          ) : (
            <>
              <h1 className="welcome-message">
                Welcome back, <span>{user?.name || 'Student'}</span>!
              </h1>
              <p className="welcome-subtext">Ready to test your knowledge?</p>
              <button onClick={goToProfile} className="profile-btn">
                View Profile
              </button>
              <button onClick={goToPractice} className="practice-btn">
                Practice
              </button>

            </>
          )}
        </div>

        <div className="quiz-selection-card">
          <div className="card-header">
            <h2>Available Quizzes</h2>
            
          </div>

          {loadingQuizzes ? (
            <div className="loading-spinner" />
          ) : quizError ? (
            <div className="error-message">{quizError}</div>
          ) : quizzes.length === 0 ? (
            <div className="no-quizzes">
              <img src="/images/no-quizzes.svg" alt="No quizzes" />
              <p>No quizzes available at the moment.</p>
            </div>
          ) : (
            <>
              <div className="quiz-select-container">
                <label className="select-label" htmlFor="quiz-select">
                  Select Quiz
                </label>
                <div className="custom-select">
                  <select
                    id="quiz-select"
                    value={selectedQuiz}
                    onChange={e => setSelectedQuiz(e.target.value)}
                  >
                    <option value="">Choose a quiz…</option>
                    {quizzes.map(q => (
                      <option key={q._id} value={q.quizCode}>
                        {q.title} ({q.questions.length})
                      </option>
                    ))}
                  </select>
                  <span className="select-arrow" />
                </div>
              </div>

              <button
                onClick={handleTakeQuiz}
                disabled={!selectedQuiz}
                className="take-quiz-btn"
              >
                Start Quiz
                <svg viewBox="0 0 24 24">
                  <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>

    </div>
  );
}