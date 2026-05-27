import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AlertTriangle, MapPin, HeartPulse, Thermometer, UserMinus, ShieldAlert, Baby, Pill, ScanFace, FileWarning } from 'lucide-react';
import './Emergency.css';

const Emergency = () => {
  const { t } = useLanguage();

  const handleFindDoctor = () => {
    window.open('https://www.google.com/maps/search/hospitals+near+me', '_blank');
  };

  const redFlags = [
    { key: 'rf1', icon: <HeartPulse /> },
    { key: 'rf2', icon: <Thermometer /> },
    { key: 'rf3', icon: <ShieldAlert /> },
    { key: 'rf4', icon: <UserMinus /> },
    { key: 'rf5', icon: <Baby /> },
    { key: 'rf6', icon: <Pill /> }, // Or Bandage/Droplet icon ideally, Pill is fine proxy
    { key: 'rf7', icon: <ScanFace /> },
    { key: 'rf8', icon: <FileWarning /> }
  ];

  return (
    <div className="emergency-page">
      <div className="emergency-header text-center animate-fade-in">
        <div className="container">
          <div className="icon-wrapper alert-wrapper">
            <AlertTriangle size={40} />
          </div>
          <h1>{t('emergencyTitle')}</h1>
          <p className="emergency-subtitle">{t('safetyAlert')}</p>
        </div>
      </div>

      <div className="container emergency-container animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="red-flags-grid">
          {redFlags.map((flag, index) => (
            <div className="red-flag-card" key={flag.key} style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="flag-icon">{flag.icon}</div>
              <h3 className="flag-text">{t(flag.key)}</h3>
            </div>
          ))}
        </div>

        <div className="emergency-action text-center mt-8">
          <button className="btn btn-terracotta btn-lg btn-pulse" onClick={handleFindDoctor}>
            <MapPin size={20} />
            {t('findDoctor')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Emergency;
