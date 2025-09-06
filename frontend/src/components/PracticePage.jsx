import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './css/PracticePage.css';

export default function PracticePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const topics = ['DSA', 'JavaScript', 'WebTech', 'OOPs'];

  const handlePractice = (topic) => {
    navigate(`/practice-quiz/${id}/${topic}`);
  };

  return (
    <div className="practice-page">
      <h1>Practice Portal</h1>
      <p>Welcome, Student ID: {id}</p>
      <p>Select a topic to practice:</p>

      <div className="quiz-button-container">
        {topics.map((topic) => (
          <button
            key={topic}
            className="practice-quiz-btn"
            onClick={() => handlePractice(topic)}
          >
            Practice {topic}
          </button>
        ))}
      </div>
    </div>
  );
}