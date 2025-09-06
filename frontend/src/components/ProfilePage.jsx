// src/pages/ProfilePage.jsx
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './css/ProfilePage.css';

export default function ProfilePage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    
    async function fetchProfile() {
      try {
        const { data } = await axios.get(`http://localhost:9000/api/user/profile/${id}`, {
          signal: controller.signal
        });
        setUser(data.user || null);
        setResults(Array.isArray(data.results) ? data.results : []);
        setError('');
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error('Fetch error:', err);
          setError(err.response?.data?.msg || 'Failed to load profile data');
        }
      } finally {
        setLoading(false);
        }
    }
    
    fetchProfile();
    return () => controller.abort();
  }, [id]);

  if (loading) return (
    <div className="profile-loading">
      <div className="spinner"></div>
      <p>Loading your profile...</p>
    </div>
  );

  if (error) return (
    <div className="profile-error">
      <div className="error-icon">⚠️</div>
      <h3>Something went wrong</h3>
      <p>{error}</p>
      <button onClick={() => window.location.reload()} className="retry-btn">
        Try Again
      </button>
    </div>
  );

  if (!user) return (
    <div className="profile-not-found">
      <div className="not-found-icon">🔍</div>
      <h3>User not found</h3>
      <p>The requested profile could not be loaded.</p>
    </div>
  );

  return (
    <div className="profile-container">
      <header className="profile-header">
        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h1 className="profile-title">Welcome, {user.name}!</h1>
        <p className="profile-subtitle">Your learning journey at a glance</p>
      </header>

      <section className="profile-info-section">
        <h2 className="section-title">Personal Information</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Email</span>
            <span className="info-value">{user.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Role</span>
            <span className="info-value">Student</span>
          </div>
        </div>
      </section>

      <section className="results-section">
        <h2 className="section-title">Your Quiz Results</h2>
        
        {results.length === 0 ? (
          <div className="empty-results">
            <div className="empty-icon">📝</div>
            <p>No quizzes attempted yet</p>
            <p className="empty-subtext">Take your first quiz to see results here!</p>
          </div>
        ) : (
          <div className="results-table-container">
            <table className="results-table">
              <thead>
                <tr>
                  <th className="quiz-col">Quiz</th>
                  <th className="score-col">Score</th>
                  <th className="status-col">Status</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r._id}>
                    <td className="quiz-col">
                      {r.quiz?.title || `Quiz #${r.quiz?._id?.slice(-4) || 'N/A'}`}
                    </td>
                    <td className="score-col">
                      <div className={`score-pill ${getScoreClass(r.score)}`}>
                        {r.score ?? 'N/A'}
                      </div>
                    </td>
                    <td className="status-col">
                      <span className={`status-badge ${r.status?.toLowerCase() || ''}`}>
                        {r.status || 'N/A'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

// Helper function for score styling
function getScoreClass(score) {
  if (score === undefined || score === null) return 'na';
  if (score >= 80) return 'excellent';
  if (score >= 60) return 'good';
  if (score >= 40) return 'average';
  return 'poor';
}