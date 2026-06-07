import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './components/Register';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Landing path automatically shifts onto registration core */}
          <Route path="/" element={<Navigate to="/register" />} />
          <Route path="/register" element={<Register />} />
          
          {/* Temporary placeholder routes until pulled onto laptop */}
          <Route path="/dashboard" element={<div style={{padding:'20px', fontFamily:'sans-serif'}}><h2>User Dashboard Loaded Successfully!</h2><p>Welcome to your automated task matrix panel.</p></div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

