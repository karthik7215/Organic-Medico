import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import SafetyAlert from './components/SafetyAlert';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Conditions from './pages/Conditions';
import SymptomChecker from './pages/SymptomChecker';
import ConditionView from './pages/ConditionView';
import Emergency from './pages/Emergency';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <div className="app-container">
            <SafetyAlert />
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/conditions" element={<Conditions />} />
                <Route path="/symptom-checker" element={<SymptomChecker />} />
                <Route path="/condition/:id" element={<ConditionView />} />
                <Route path="/emergency" element={<Emergency />} />
              </Routes>
            </main>
            <Footer />
            <BottomNav />
          </div>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
