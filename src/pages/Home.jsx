import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { conditions } from '../data/mockData';
import { Search, ArrowRight, ArrowRightCircle } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Navigate to conditions page with search state if needed, or just go to conditions
      navigate('/conditions');
    }
  };

  const popConditions = conditions.slice(0, 6);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container hero-container animate-fade-in">
          <div className="hero-content">
            <h1 className="hero-title">{t('heroTitle')}</h1>
            <p className="hero-subtitle">{t('heroSubtitle')}</p>
            
            <form onSubmit={handleSearch} className="search-wrapper glass-panel">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                className="search-input" 
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </form>
            
            <div className="hero-cta">
              <Link to="/symptom-checker" className="btn btn-terracotta">
                {t('analyzeSymptoms')}
              </Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="morphing-bg"></div>
            <svg viewBox="0 0 400 400" className="hero-illustration">
              {/* Mortar Group */}
              <g className="mortar-group">
                <path d="M 100 200 C 100 300, 150 350, 200 350 C 250 350, 300 300, 300 200 L 100 200 Z" fill="#6b8e23" />
                <ellipse cx="200" cy="200" rx="100" ry="30" fill="#4a6616" />
                <ellipse cx="200" cy="190" rx="80" ry="20" fill="rgba(245,245,220,0.2)" />
              </g>

              {/* Pestle Group */}
              <g className="pestle-group">
                <path d="M 180 80 L 220 80 L 210 230 L 190 230 Z" fill="#8b5a2b" transform="rotate(15 200 200)" />
                <circle cx="215" cy="70" r="25" fill="#8b5a2b" transform="rotate(15 200 200)" />
              </g>

              {/* Tulsi Leaves */}
              <path className="leaf-right" d="M 230 180 C 250 150, 290 140, 320 180 C 290 200, 250 200, 230 180 Z" fill="#6b8e23" transform="rotate(-20 230 180)" />
              <path className="leaf-left" d="M 160 180 C 130 140, 90 150, 70 190 C 100 210, 140 200, 160 180 Z" fill="#4a6616" transform="rotate(10 160 180)" />

              {/* Lemon */}
              <ellipse className="lemon-item" cx="110" cy="280" rx="35" ry="45" fill="#f4d03f" transform="rotate(-30 110 280)" />

              {/* Ginger Group */}
              <g className="ginger-group">
                <path d="M 310 280 C 330 260, 350 270, 340 300 C 330 330, 300 320, 290 300 C 280 280, 290 260, 310 280 Z" fill="#d2b48c" />
                <circle cx="340" cy="290" r="15" fill="#d2b48c" />
                <circle cx="295" cy="310" r="12" fill="#d2b48c" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      <section className="conditions-section container">
        <div className="section-header text-center mb-8">
          <h2>{t('conditionsLink')}</h2>
        </div>
        <div className="conditions-grid">
          {popConditions.map((condition, index) => (
            <div className="condition-card" key={condition.id} style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="card-content">
                <h3 className="card-title">{t(condition.nameKey)}</h3>
                <p className="card-desc">{t(condition.descriptionKey)}</p>
              </div>
              <div className="card-footer">
                <Link to={`/condition/${condition.id}`} className="read-more">
                  <span>{t('readMore')}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="view-all-wrapper text-center mt-8">
          <Link to="/conditions" className="btn btn-secondary btn-lg">
            <span>{t('viewAllConditions')}</span>
            <ArrowRightCircle size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
