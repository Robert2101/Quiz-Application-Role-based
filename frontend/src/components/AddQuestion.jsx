import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminNav from './AdminNav';
import "./css/AddQuestion.css";

const AddQuestion = () => {
  const [formData, setFormData] = useState({
    text: '',
    option1: '',
    description: '',
    option2: '',
    option3: '',
    option4: '',
    correctOptions: [],
    quizCode: ''
  });

  const [quizCodes, setQuizCodes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizCodes = async () => {
      try {
        const res = await axios.get('http://localhost:9000/quiz/quizzes');
        setQuizCodes(res.data);
      } catch (err) {
        console.error('Error fetching quiz codes:', err);
      }
    };

    fetchQuizCodes();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => {
        let updated = prev.correctOptions;
        if (checked) {
          updated = [...updated, value];
        } else {
          updated = updated.filter((v) => v !== value);
        }
        return { ...prev, correctOptions: updated };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const { text, description, option1, option2, option3, option4, correctOptions, quizCode } = formData;
  
    try {
      await axios.post('http://localhost:9000/quiz/add-question', {
        text,
        description,
        options: [option1, option2, option3, option4],
        correctOption: correctOptions,
        quizCode: Number(quizCode)
      });
  
      alert("Question added successfully!");
      navigate('/admin-dashboard/');
    } catch (err) {
      console.error('Error adding question:', err);
      alert('Failed to add question');
    }
  };

  const { text, option1, option2, option3, option4, correctOptions, quizCode, description } = formData;

  const options = [
    { label: 'Option 1', value: option1 },
    { label: 'Option 2', value: option2 },
    { label: 'Option 3', value: option3 },
    { label: 'Option 4', value: option4 }
  ];

  return (
    <div className="add-question-container">
      <AdminNav className="admin-nav-top" />
      <div className="add-question-content">
        <div className="add-question-card">
          <div className="card-header">
            <h1 className="add-question-title">Add New Question</h1>
          </div>
          
          <form onSubmit={handleSubmit} className="add-question-form">
            <div className="form-section">
              <h2 className="section-title">Question Text</h2>
              <textarea
                id="text"
                name="text"
                value={text}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Enter your question here..."
                rows="3"
              />
            </div>
            
            

            <div className="form-section">
              <h2 className="section-title">Answer Options</h2>
              <div className="options-row">
                {options.slice(0, 2).map((opt, idx) => (
                  <div className="option-input-group" key={idx}>
                    <input
                      type="text"
                      id={`option${idx + 1}`}
                      name={`option${idx + 1}`}
                      value={opt.value}
                      onChange={handleChange}
                      required
                      className="form-input option-input"
                      placeholder={`Enter option ${idx + 1}`}
                    />
                  </div>
                ))}
              </div>
              <div className="options-row">
                {options.slice(2, 4).map((opt, idx) => (
                  <div className="option-input-group" key={idx + 2}>
                    <input
                      type="text"
                      id={`option${idx + 3}`}
                      name={`option${idx + 3}`}
                      value={opt.value}
                      onChange={handleChange}
                      required
                      className="form-input option-input"
                      placeholder={`Enter option ${idx + 3}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">Correct Answers</h2>
              <div className="correct-options-grid">
                {options.map((opt, idx) => (
                  opt.value && (
                    <div key={idx} className="option-checkbox">
                      <input
                        type="checkbox"
                        id={`correctOption-${idx}`}
                        name="correctOptions"
                        value={opt.value}
                        checked={correctOptions.includes(opt.value)}
                        onChange={handleChange}
                        className="form-check-input"
                      />
                      <label htmlFor={`correctOption-${idx}`} className="form-check-label">
                        {opt.value}
                      </label>
                    </div>
                  )
                ))}
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">Assign to Quiz</h2>
              <select
                id="quizCode"
                name="quizCode"
                value={quizCode}
                onChange={handleChange}
                required
                className="form-select"
              >
                <option value="">Select a quiz</option>
                {quizCodes.map((quiz) => (
                  <option key={quiz._id} value={quiz.quizCode}>
                    {quiz.quizCode} - {quiz.title}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="submit-btn">
              Add Question
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddQuestion;