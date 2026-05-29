import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AIAnalyzer from './pages/AIAnalyzer';
import NutritionPage from './pages/NutritionPage';
import MindJournal from './pages/MindJournal';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analyzer" element={<AIAnalyzer />} />
        <Route path="/nutrition" element={<NutritionPage />} />
        <Route path="/journal" element={<MindJournal />} />
      </Routes>
    </Router>
  );
}

export default App;
