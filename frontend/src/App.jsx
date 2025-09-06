import React from 'react';
import "./index.css";
import { HashRouter, Routes, Route } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import AdminDashBoard from './components/AdminDashBoard';
import StudentDashBoard from './components/StudentDashBoard';
import Home from './components/Home';
import CreateQuiz from './components/CreateQuiz';
import AddQuestion from './components/AddQuestion';
import QuizList from './components/QuizList';
import QuizQuestions from './components/QuizQuestions';
import TakeQuiz from './components/TakeQuiz';
import AdminResults from './components/AdminResults';
import ProfilePage from './components/ProfilePage';
import TakeFeedback from './components/TakeFeedback';
import AdminFeedbacks from './components/AdminFeedbacks';
import PracticePage from './components/PracticePage';
import PracticeQuiz from './components/PracticeQuiz';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '0', margin: '0' }}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/student-dashboard/:id" element={<StudentDashBoard />} />
          <Route path="/admin-dashboard" element={<AdminDashBoard />} />
          <Route path="/create-quiz" element={<CreateQuiz />} />
          <Route path="/add-question" element={<AddQuestion />} />
          <Route path="/quiz-list" element={<QuizList />} />
          <Route path="/quizcode/questions/:quizCode" element={<QuizQuestions />} />
          <Route path="/take-quiz/:id/:quizCode" element={<TakeQuiz />} />
          <Route path="/admin-results" element={<AdminResults />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/feedback" element={<TakeFeedback />} />
          <Route path="/admin-feedbacks" element={<AdminFeedbacks />} />
          <Route path="/practice/:id" element={<PracticePage />} />
          <Route path="/practice-quiz/:id/:topic" element={<PracticeQuiz />} />
        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;