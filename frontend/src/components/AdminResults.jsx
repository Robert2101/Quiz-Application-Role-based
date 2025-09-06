import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminNav from './AdminNav';

const AdminResults = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get('http://localhost:9000/result/results');
        setResults(res.data);
      } catch (err) {
        console.error('Failed to fetch results:', err);
      }
    };

    fetchResults();
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <AdminNav />
      <div style={{ margin: '2rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '2rem' }}>
          <thead>
            <tr>
              <th style={thStyle}>Username</th>
              <th style={thStyle}>Quiz Code</th>
              <th style={thStyle}>Score</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result._id}>
                <td style={tdStyle}>{result.student.name}</td>
                <td style={tdStyle}>{result.quiz}</td>
                <td style={tdStyle}>{result.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = {
  textAlign: 'center',
  border: '1px solid #ccc',
  padding: '0.5rem',
  background: '#eee',
};

const tdStyle = {
  textAlign: 'center',
  border: '1px solid #ccc',
  padding: '0.5rem',
};

export default AdminResults;