import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import StudentNav from './StudentNav';
import './css/TakeQuiz.css';

export default function TakeQuiz() {
  const { id, quizCode } = useParams();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    const fetchQuizData = async () => {
      try {
        const res = await axios.get(`http://localhost:9000/quiz/questions/${quizCode}`);
        const data = res.data;
        setQuestions(data.questions || data);
      } catch (err) {
        console.error('Error fetching quiz data:', err.response ? err.response.data : err.message);
      }
    };

    fetchQuizData();
  }, [quizCode]);

  const handleUserAnswerChange = (qId, idx) => {
    setAnswers(prev => {
      const selected = new Set(prev[qId] || []);
      selected.has(idx) ? selected.delete(idx) : selected.add(idx);
      return { ...prev, [qId]: Array.from(selected) };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitted) return;

    setSubmitted(true);

    let score = 0;
    const submittedAnswers = [];

    questions.forEach((q) => {
      const selected = answers[q._id] || [];
      submittedAnswers.push({
        questionId: q._id,
        selectedOptions: selected.map(i => q.options[i])
      });

      const correct = q.correctOption.map(opt => q.options.indexOf(opt)).sort();
      const selectedSorted = [...selected].sort();
      if (JSON.stringify(correct) === JSON.stringify(selectedSorted)) {
        score += 10;
      }
    });

    try {
      await axios.post('http://localhost:9000/result/record-result', {
        student: id,
        quiz: quizCode,
        answers: submittedAnswers
      });

      navigate('/feedback', {
        state: {
          studentId: id,
          quizCode,
          userAnswers: submittedAnswers
        }
      });
    } catch (err) {
      console.error('Error submitting quiz:', err.response ? err.response.data : err.message);
      alert('Error submitting quiz');
    }
  };

  return (
    <div className="quiz-background">
      <StudentNav />
      <div className="quiz-container">
        <h2 className="quiz-title">Quiz: {quizCode}</h2>
        <form onSubmit={handleSubmit}>
          {questions.map((q, i) => (
            <div key={q._id} className="quiz-question">
              <h5>{i + 1}. {q.text}</h5>
              <div className="quiz-options">
                {q.options.map((opt, idx) => (
                  <div key={idx} className="quiz-option">
                    <input
                      type="checkbox"
                      checked={(answers[q._id] || []).includes(idx)}
                      onChange={() => handleUserAnswerChange(q._id, idx)}
                    />
                    {String.fromCharCode(65 + idx)}. {opt}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="quiz-submit">
            <button type="submit" className="submit-button">Submit Quiz</button>
          </div>
        </form>
      </div>
    </div>
  );
}