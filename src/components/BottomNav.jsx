import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Home, BookOpen, Activity, AlertCircle } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
  const { t } = useLanguage();
  const location = useLocation();

  return (
    <div className="bottom-nav">
      <Link to="/" className={`bottom-nav-item ${location.pathname === '/' ? 'active' : ''}`}>
        <Home size={20} />
        <span>{t('home')}</span>
      </Link>
      
      <Link to="/conditions" className={`bottom-nav-item ${location.pathname === '/conditions' ? 'active' : ''}`}>
        <BookOpen size={20} />
        <span>{t('conditionsLink')}</span>
      </Link>
      
      <Link to="/symptom-checker" className={`bottom-nav-item ${location.pathname === '/symptom-checker' ? 'active' : ''}`}>
        <Activity size={20} />
        <span>{t('symptomChecker')}</span>
      </Link>
      
      <Link to="/emergency" className={`bottom-nav-item emergency-nav-item ${location.pathname === '/emergency' ? 'active' : ''}`}>
        <AlertCircle size={20} />
        <span>{t('emergencyLink')}</span>
      </Link>
    </div>
  );
};

export default BottomNav;
