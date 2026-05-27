import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Leaf } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <Leaf size={24} />
            <span>{t('appTitle')}</span>
          </Link>
          <p className="footer-tagline">{t('appTagline')}</p>
        </div>

        <div className="footer-links">
          <Link to="/">{t('home')}</Link>
          <Link to="/conditions">{t('conditionsLink')}</Link>
          <Link to="/symptom-checker">{t('symptomChecker')}</Link>
          <Link to="/emergency" className="text-terracotta">{t('emergencyLink')}</Link>
        </div>

        <div className="footer-disclaimer">
          <p>{t('disclaimerShort')}</p>
        </div>
      </div>
      <div className="footer-bottom text-center">
        <p>&copy; {new Date().getFullYear()} {t('appTitle')}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
