import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import StudentNav from './StudentNav';
import "./css/TakeFeedback.css";

export default function TakeFeedback() {
    const location = useLocation();
    const navigate = useNavigate();
    const { studentId, quizCode, userAnswers } = location.state || {};

    const [feedback, setFeedback] = useState('');
    const [questions, setQuestions] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const res = await axios.get(`http://localhost:9000/api/questions/${quizCode}`);
                setQuestions(res.data);
            } catch (err) {
                console.error('Error fetching questions:', err);
            }
        };

        fetchQuestions();
    }, [quizCode]);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            await axios.post('http://localhost:9000/api/feedback/submit', {
                studentId,
                quizId: quizCode,
                feedbackText: feedback
            });

            // Show success message with animation
            const successMessage = document.querySelector('.success-message');
            successMessage.style.display = 'block';
            setTimeout(() => {
                navigate('/');
            }, 2000);
        } catch (err) {
            console.error('Error submitting feedback:', err);
            alert('Could not submit feedback. Try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="feedback-background">
            <StudentNav />
            <div className="feedback-container">
                <div className="feedback-header">
                    <h1>Knowledge Gained, Wisdom Shared</h1>
                    <p className="subtitle">Your feedback helps us grow together</p>
                    <div className="decoration-line"></div>
                </div>

                <div className="content-wrapper">
                    <div className="questions-section">
                        <h2><span className="icon">📚</span> Quiz Review</h2>
                        <p className="section-description">Review the questions and correct answers below:</p>

                        {questions.map((q, index) => {
                            const userAnswerObj = userAnswers?.find(a => a.questionId === q._id);
                            const userSelected = userAnswerObj?.selectedOptions || [];

                            return (
                                <div key={q._id} className="question-block">
                                    <p className="question-text">
                                        <span className="question-number">Q{index + 1}:</span> {q.text}
                                    </p>
                                    <ul className="options-list">
                                        {q.options.map((opt, i) => {
                                            const isCorrect = q.correctOption.includes(opt);
                                            const isSelected = userSelected.includes(opt);
                                            return (
                                                <li
                                                    key={i}
                                                    className={`option-item ${isCorrect ? 'correct' : ''
                                                        } ${isSelected ? 'selected' : ''}`}
                                                >
                                                    {opt}
                                                    {isCorrect && <span className="correct-icon">✓</span>}
                                                    {isSelected && !isCorrect && <span className="wrong-icon">✗</span>}
                                                </li>
                                            );
                                        })}
                                    </ul>

                                    {q.explanation && (
                                        <div className="explanation-box">
                                            <p className="explanation-label">Explanation:</p>
                                            <p>{q.explanation}</p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="feedback-section">
                        <h2><span className="icon">💬</span> Share Your Thoughts</h2>
                        <p className="motivation-text">
                            "Your voice matters! Help us improve by sharing your honest feedback.
                            What did you enjoy? What could be better? Every suggestion helps create
                            a better learning experience for everyone."
                        </p>

                        <div className="feedback-input-container">
                            <textarea
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                                rows="8"
                                placeholder="Write your feedback here..."
                                className="feedback-textarea"
                            />
                            <div className="character-count">{feedback.length}/500</div>
                        </div>

                        <div className="button-group">
                            <button
                                onClick={handleSubmit}
                                className="submit-button"
                                disabled={isSubmitting || !feedback.trim()}
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                                <span className="button-icon">🚀</span>
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="skip-button"
                            >
                                Skip for Now
                                <span className="button-icon">↩️</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="success-message">
                    <div className="success-content">
                        <span className="success-icon">🎉</span>
                        <h3>Thank You for Your Feedback!</h3>
                        <p>Your insights are invaluable to us.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}