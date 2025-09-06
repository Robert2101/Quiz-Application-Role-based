import React from 'react';
import AdminNav from './AdminNav';
import './css/AdminDashboard.css'; // CSS for styling

const AdminDashBoard = () => {
  return (
    <div className="admin-dashboard">
      <AdminNav />
      <div className="dashboard-body">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h2 className="dashboard-heading">👋 Welcome Admin!</h2>
            <p className="dashboard-subtext">
              You have full control over quizzes, users, and results. Use the navigation bar to manage all aspects of the platform.
            </p>
          </div>
          <div className="dashboard-hero-image">
            <div className="quiz-icon">
              <div className="quiz-paper"></div>
              <div className="pencil"></div>
            </div>
          </div>
        </div>

        <div className="dashboard-features">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Quiz Management</h3>
            <p>Create, edit, and organize quizzes with our intuitive tools.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Results Analytics</h3>
            <p>View detailed student submissions and performance metrics.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>User Score Overview</h3>
            <p>
              View scores of all users in one place. Track performance, compare results, and monitor progress easily.
            </p>
          </div>
        </div>

        <div className="quick-tips">
        <h3 className="feature-title">Pro Tips for Admins</h3>
<ul className="dashboard-list">
  <li>Regularly monitor user scores to track overall progress and engagement.</li>
  <li>Use detailed explanations in questions to help learners understand concepts better.</li>
  <li>Update quizzes periodically to keep content fresh and relevant.</li>
  <li>Use clear quiz titles and codes to stay organized while managing multiple quizzes.</li>
  <li>Export user results for offline analysis or reporting when needed.</li>
</ul>
          <p className="dashboard-tip">
            💡 Regularly update quizzes to keep content fresh and engaging!
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashBoard;