// src/pages/AdminFeedbacks.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminFeedbacks = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("http://localhost:9000/api/feedback/all")
            .then(res => {
                setFeedbacks(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("❌ Error fetching feedbacks:", err);
                setLoading(false);
            });
    }, []);

    return (
        <div style={{ padding: "2rem" }}>
            <h2 style={{ fontFamily: "Roboto Slab, serif", marginBottom: "1rem" }}>All Feedbacks</h2>
            {loading ? (
                <p>Loading...</p>
            ) : feedbacks.length === 0 ? (
                <p>No feedbacks yet.</p>
            ) : (
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ backgroundColor: "#333", color: "#fff" }}>
                            <th style={thStyle}>#</th>
                            <th style={thStyle}>Student ID</th>
                            <th style={thStyle}>Quiz ID</th>
                            <th style={thStyle}>Feedback</th>
                            <th style={thStyle}>Submitted At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {feedbacks.map((fb, index) => (
                            <tr key={fb._id} style={{ borderBottom: "1px solid #ccc" }}>
                                <td style={tdStyle}>{index + 1}</td>
                                <td style={tdStyle}>{fb.studentId}</td>
                                <td style={tdStyle}>{fb.quizId}</td>
                                <td style={tdStyle}>{fb.feedbackText}</td>
                                <td style={tdStyle}>{new Date(fb.submittedAt).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

const thStyle = { padding: "0.75rem", textAlign: "left" };
const tdStyle = { padding: "0.75rem" };

export default AdminFeedbacks;