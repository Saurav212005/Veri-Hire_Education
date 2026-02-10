import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import HomePage from './components/HomePage';
import JobsPage from './components/JobsPage';
import InternshipPage from './components/InternshipPage';
import MePage from './components/MePage';
import { CopilotPopup } from "@copilotkit/react-ui";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/internships" element={<InternshipPage />} />
        <Route path="/me" element={<MePage />} />

      </Routes>
      <CopilotPopup
        instructions="You are a helpful assistant and detect the post of the user and suggest the jobs and internships accordin gly"
        labels={{
          title: "JobIntern Assistant",
          initial: "Hi! How can I help you?",
        }}
      />
    </Router>
  );
}

export default App;
