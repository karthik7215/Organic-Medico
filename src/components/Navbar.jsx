import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { Leaf, Menu, X, Activity, BookOpen, AlertCircle, Sun, Moon } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="nav-logo" onClick={closeMobileMenu}>
          <Leaf className="logo-icon" size={28} />
          <span className="logo-text">{t('appTitle')}</span>
        </Link>
        
        <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            {t('home')}
          </Link>
          <Link 
            to="/conditions" 
            className={`nav-link ${location.pathname === '/conditions' ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            <BookOpen size={16} className="nav-icon" />
            <span>{t('conditionsLink')}</span>
          </Link>
          <Link 
            to="/symptom-checker" 
            className={`nav-link ${location.pathname === '/symptom-checker' ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            <Activity size={16} className="nav-icon" />
            <span>{t('symptomChecker')}</span>
          </Link>
          <Link 
            to="/emergency" 
            className={`nav-link emergency-nav-link ${location.pathname === '/emergency' ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            <AlertCircle size={16} className="nav-icon" />
            <span>{t('emergencyLink')}</span>
          </Link>
          
          <div className="language-selector">
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value)}
              className="lang-select"
            >
              <option value="en">English</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="hi">हिंदी (Hindi)</option>
            </select>
          </div>

          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
