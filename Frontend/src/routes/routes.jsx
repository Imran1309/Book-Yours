// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage';
import LandingPage from './pages/LandingPage'; // your 1st page (optional)
import './App.css';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';    
import Login from './pages/Login';
import Signup from './pages/Signup';
import Details from './pages/Details';
import ForgotPassword from './pages/ForgotPassword';
import VerifyCode from './pages/VerifyCode';

function App() {
  return (
    <Router>
      <Routes>
        {/* HomePage is now the first page shown */}
        <Route path="/" element={<HomePage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;