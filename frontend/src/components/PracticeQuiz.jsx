import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './css/PracticeQuiz.css';

export default function PracticeQuiz() {
    const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
    const { topic } = useParams(); // get topic from URL
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quizStarted, setQuizStarted] = useState(false);
    const [answers, setAnswers] = useState({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [score, setScore] = useState(0);

    const shuffleArray = (array) => {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    };

    const initializeQuiz = async () => {
        try {
            setLoading(true);
            setError(null);

            let questionsData;

            switch (topic.toLowerCase()) {
                case 'dsa':
                    questionsData = (await import('./dsaQuestions.json')).default;
                    break;
                case 'javascript':
                    questionsData = (await import('./javascriptQuestions.json')).default;
                    break;
                case 'webtech':
                    questionsData = (await import('./webtechQuestions.json')).default;
                    break;
                case 'oops':
                    questionsData = (await import('./oopsQuestions.json')).default;
                    break;
                default:
                    throw new Error('Invalid topic');
            }

            const shuffled = shuffleArray(questionsData).slice(0, 10);
            const questionsWithOptions = shuffled.map(q => ({
                ...q,
                shuffledOptions: shuffleArray(q.options),
                correctAnswerIndex: q.options[q.correctAnswer]
            }));

            setQuestions(questionsWithOptions);
            setQuizStarted(true);
        } catch (err) {
            console.error('Error loading quiz:', err);
            setError('Failed to load questions. Try another topic.');
        } finally {
            setLoading(false);
        }
    };

    const handleOptionSelect = (questionIndex, optionIndex) => {
        if (quizSubmitted || timeLeft <= 0) return;
        setAnswers(prev => ({ ...prev, [questionIndex]: optionIndex }));
    };

    const handleSubmit = () => {
        let tempScore = 0;
        questions.forEach((q, i) => {
            if (answers[i] === q.correctAnswer) tempScore++;
        });
        setScore(tempScore);
        setQuizSubmitted(true);
    };

    const handleRestart = () => {
        setQuizSubmitted(false);
        setAnswers({});
        setScore(0);
        setTimeLeft(600);
        initializeQuiz();
    };

    const formatTime = (seconds) => {
        const min = Math.floor(seconds / 60);
        const sec = seconds % 60;
        return `${min}:${sec < 10 ? '0' + sec : sec}`;
    };

    useEffect(() => {
        initializeQuiz();
    }, [topic]);

    useEffect(() => {
        if (!quizStarted || quizSubmitted) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [quizStarted, quizSubmitted]);

    if (loading) return <div>Loading Quiz...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="quiz-container">
            <h2>{topic.toUpperCase()} Quiz</h2>
            <div className="quiz-header">
                <h2>DSA Quiz Challenge</h2>
                <div className={`timer ${timeLeft <= 30 ? 'warning' : ''} ${timeLeft <= 10 ? 'danger' : ''}`}>
                    ⏱️ Time left: {formatTime(timeLeft)}
                    {timeLeft <= 30 && <div className="time-warning">{timeLeft <= 10 ? 'Hurry!' : 'Time running out!'}</div>}
                </div>
            </div>

            {questions.map((q, i) => (
                <div key={q.id} className="question-card">
                    <div className="question-text">
                        <span className="question-number">Q{i + 1}:</span>
                        <span>{q.question}</span>
                    </div>
                    <div className="options-grid">
                        {q.shuffledOptions.map((option, idx) => {
                            const isSelected = answers[i] === idx;
                            let optionClass = "option-btn";

                            if (quizSubmitted) {
                                if (idx === q.correctAnswer) {
                                    optionClass += " correct";
                                } else if (isSelected && idx !== q.correctAnswer) {
                                    optionClass += " incorrect";
                                }
                            } else if (isSelected) {
                                optionClass += " selected";
                            }

                            return (
                                <button
                                    key={idx}
                                    className={optionClass}
                                    onClick={() => handleOptionSelect(i, idx)}
                                    disabled={quizSubmitted || timeLeft <= 0}
                                >
                                    {String.fromCharCode(65 + idx)}. {option}
                                </button>
                            );
                        })}
                    </div>
                    {quizSubmitted && (
                        <div className="explanation">
                            {answers[i] === q.correctAnswer ? (
                                <span className="correct-feedback">✓ Correct!</span>
                            ) : (
                                <span className="incorrect-feedback">
                                    ✗ The correct answer was: {q.options[q.correctAnswer]}
                                </span>
                            )}
                            <div className="explanation-text">{q.explanation}</div>
                        </div>
                    )}
                </div>
            ))}

            {!quizSubmitted ? (
                <div className="quiz-footer">
                    <div className="progress">
                        Answered: {Object.keys(answers).length}/{questions.length}
                    </div>
                    <button
                        onClick={handleSubmit}
                        className="submit-btn"
                        disabled={Object.keys(answers).length < questions.length || timeLeft <= 0}
                    >
                        {timeLeft <= 0 ? 'Time Expired - Submitting...' : 'Submit Answers'}
                    </button>
                </div>
            ) : (
                <div className="results">
                    <h3>Quiz Completed!</h3>
                    <p className="score-display">
                        Your score: <span className="score-value">{score}</span> out of <span>{questions.length}</span>
                        <span className="score-percentage">({Math.round((score / questions.length) * 100)}%)</span>
                    </p>
                    <div className="score-message">
                        {score === questions.length ? 'Perfect! 🎯' :
                            score >= questions.length * 0.8 ? 'Excellent! 🌟' :
                                score >= questions.length * 0.6 ? 'Good job! 👍' :
                                    'Keep practicing! 💪'}
                    </div>
                    <button
                        onClick={handleRestart}
                        className="retry-btn"
                    >
                        Try Another Quiz
                    </button>
                </div>
            )}
        </div>
    );
}