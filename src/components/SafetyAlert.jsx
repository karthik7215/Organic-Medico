import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AlertTriangle } from 'lucide-react';
import './SafetyAlert.css';

const SafetyAlert = () => {
  const { t } = useLanguage();

  return (
    <div className="safety-alert">
      <div className="container safety-content">
        <AlertTriangle size={18} className="safety-icon" />
        <p className="safety-text">{t('safetyAlert')}</p>
      </div>
    </div>
  );
};

export default SafetyAlert;
