import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ReviewPage() {
    const { state } = useLocation();
    const navigate = useNavigate();
    console.log("Received state:", state);
    const [reviewData, setReviewData] = useState(state?.review || []);
    const [score, setScore] = useState(state?.score || 0);
    const [quizCode, setQuizCode] = useState(state?.quizCode || null);
    const [loading, setLoading] = useState(!state?.review);

    useEffect(() => {
        if (!reviewData.length && quizCode) {
            // Fetch review data from backend using quizCode
            const fetchReview = async () => {
                try {
                    const res = await axios.get(`http://localhost:9000/review/${quizCode}`);
                    setReviewData(res.data.review);
                    setScore(res.data.score);
                } catch (err) {
                    console.error('Error fetching review:', err);
                } finally {
                    setLoading(false);
                }
            };

            fetchReview();
        }
    }, [quizCode, reviewData]);

    if (!reviewData || reviewData.length === 0) {
        return (
            <div style={{ padding: '2rem' }}>
                <h2>No review data found</h2>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        );
    }

    return (
        <div style={{ padding: '2rem' }}>
            <h2>Review Page</h2>
            <p><strong>Your Score:</strong> {score}</p>

            {reviewData.map((item, index) => (
                <div key={index} style={{ marginBottom: '1.5rem' }}>
                    <h4>Q{index + 1}: {item.question.text}</h4>
                    {item.question.description && (
                        <p><strong>Description:</strong> {item.question.description}</p>
                    )}
                    <ul>
                        {item.question.options.map((opt, idx) => {
                            const isCorrect = item.question.correctOption.includes(opt);
                            const isSelected = item.selectedOptions.includes(opt);
                            return (
                                <li
                                    key={idx}
                                    style={{
                                        color: isCorrect ? 'green' : isSelected ? 'red' : 'black',
                                        fontWeight: isCorrect || isSelected ? 'bold' : 'normal'
                                    }}
                                >
                                    {String.fromCharCode(65 + idx)}. {opt}
                                    {isCorrect && ' ✅'}
                                    {isSelected && !isCorrect && ' ❌'}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </div>
    );
}