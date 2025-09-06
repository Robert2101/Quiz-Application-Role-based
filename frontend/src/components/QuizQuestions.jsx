import AdminNav from './AdminNav';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function QuizQuestions() {
  const { quizCode } = useParams();
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(`http://localhost:9000/quiz/questions/${quizCode}`);
        setQuestions(res.data.questions);
      } catch (err) {
        console.error(err);
      }
    };

    fetchQuestions();
  }, [quizCode]);

  const handleDelete = async (questionId) => {
    try {
      await axios.delete(`http://localhost:9000/quiz/question/${questionId}`);
      setQuestions(questions.filter((question) => question._id !== questionId));
      alert('Question deleted successfully');
    } catch (err) {
      console.error(err);
      alert('Failed to delete question');
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <AdminNav />
      <div style={{ marginLeft: '30px', marginTop: '20px' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            border: '1px solid #ddd',
          }}
        >
          <thead>
            <tr>
              <th
                style={{
                  textAlign: 'center',
                  padding: '8px',
                  backgroundColor: '#f4f4f4',
                  fontWeight: 'bold',
                }}
              >
                Question ID
              </th>
              <th
                style={{
                  textAlign: 'center',
                  padding: '8px',
                  backgroundColor: '#f4f4f4',
                  fontWeight: 'bold',
                }}
              >
                Text
              </th>
              <th
                style={{
                  textAlign: 'center',
                  padding: '8px',
                  backgroundColor: '#f4f4f4',
                  fontWeight: 'bold',
                }}
              >
                Option 1
              </th>
              <th
                style={{
                  textAlign: 'center',
                  padding: '8px',
                  backgroundColor: '#f4f4f4',
                  fontWeight: 'bold',
                }}
              >
                Option 2
              </th>
              <th
                style={{
                  textAlign: 'center',
                  padding: '8px',
                  backgroundColor: '#f4f4f4',
                  fontWeight: 'bold',
                }}
              >
                Option 3
              </th>
              <th
                style={{
                  textAlign: 'center',
                  padding: '8px',
                  backgroundColor: '#f4f4f4',
                  fontWeight: 'bold',
                }}
              >
                Option 4
              </th>
              <th
                style={{
                  textAlign: 'center',
                  padding: '8px',
                  backgroundColor: '#f4f4f4',
                  fontWeight: 'bold',
                }}
              >
                Correct Option
              </th>
              <th
                style={{
                  textAlign: 'center',
                  padding: '8px',
                  backgroundColor: '#f4f4f4',
                  fontWeight: 'bold',
                }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {questions.map((question) => (
              <tr key={question._id}>
                <td
                  style={{
                    textAlign: 'center',
                    padding: '10px',
                    borderBottom: '1px solid #ddd',
                  }}
                >
                  {question._id}
                </td>
                <td
                  style={{
                    textAlign: 'center',
                    padding: '10px',
                    borderBottom: '1px solid #ddd',
                  }}
                >
                  {question.text}
                </td>
                <td
                  style={{
                    textAlign: 'center',
                    padding: '10px',
                    borderBottom: '1px solid #ddd',
                  }}
                >
                  {question.options[0]}
                </td>
                <td
                  style={{
                    textAlign: 'center',
                    padding: '10px',
                    borderBottom: '1px solid #ddd',
                  }}
                >
                  {question.options[1]}
                </td>
                <td
                  style={{
                    textAlign: 'center',
                    padding: '10px',
                    borderBottom: '1px solid #ddd',
                  }}
                >
                  {question.options[2]}
                </td>
                <td
                  style={{
                    textAlign: 'center',
                    padding: '10px',
                    borderBottom: '1px solid #ddd',
                  }}
                >
                  {question.options[3]}
                </td>
                <td
                  style={{
                    textAlign: 'center',
                    padding: '10px',
                    borderBottom: '1px solid #ddd',
                  }}
                >
                  {question.correctOption}
                </td>
                <td
                  style={{
                    textAlign: 'center',
                    padding: '10px',
                    borderBottom: '1px solid #ddd',
                  }}
                >
                  <button
                    onClick={() => handleDelete(question._id)}
                    style={{
                      backgroundColor: '#dc3545',
                      color: 'white',
                      padding: '6px 12px',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default QuizQuestions;