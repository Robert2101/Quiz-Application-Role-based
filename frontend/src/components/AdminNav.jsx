import React from 'react';
import { Link } from 'react-router-dom';

const AdminNav = () => {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', padding: '1rem', backgroundColor: '#333' }}>
      <Link
        to="/admin-dashboard"
        style={{
          fontWeight: '500',
          fontSize: '2rem',
          fontFamily: 'Roboto Slab, serif',
          color: 'wheat',
          textDecoration: 'none',
          marginRight: 'auto',
        }}
      >
        Quiz Master
      </Link>
      <Link to="/create-quiz/" style={linkStyle}>Create Quiz</Link>
      <Link to="/add-question/" style={linkStyle}>Add Questions</Link>
      <Link to="/quiz-list/" style={linkStyle}>Quiz List</Link>
      <Link to="/admin-results/" style={linkStyle}>Scores</Link>
      <Link to="/admin-feedbacks/" style={linkStyle}>Feedbacks</Link> {/* ✅ New Link */}
      <Link to="/" style={linkStyle}>Logout</Link>
    </nav>
  );
};

const linkStyle = {
  color: 'white',
  fontSize: '1rem',
  textDecoration: 'none',
  marginRight: '1rem'
};

export default AdminNav;