import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { conditions } from '../data/mockData';
import { ArrowLeft, Clock, AlertCircle, Droplets, ListChecks } from 'lucide-react';
import './ConditionView.css';

const ConditionView = () => {
  const { id } = useParams();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const condition = conditions.find(c => c.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!condition) {
    return (
      <div className="container text-center" style={{ padding: '100px 20px' }}>
        <h2>Condition Not Found</h2>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/')}>
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="condition-view-page">
      <div className="condition-hero-banner">
        <div className="leaf-pattern"></div>
        <div className="container banner-content">
          <Link to="/conditions" className="back-link">
            <ArrowLeft size={16} />
            <span>{t('backToList')}</span>
          </Link>
          <h1 className="condition-hero-title animate-fade-in">{t(condition.nameKey)}</h1>
          <p className="condition-hero-desc animate-fade-in" style={{ animationDelay: '0.1s' }}>
            {t(condition.descriptionKey)}
          </p>
        </div>
      </div>

      <div className="container remedies-container expanded-width">
        <div className="remedies-list">
          {condition.remedies.map((remedy, index) => (
            <div className="remedy-card glass-panel animate-fade-in" key={remedy.id} style={{ animationDelay: `${0.2 + (index * 0.1)}s` }}>
              <div className="remedy-header">
                <h2>{t(remedy.titleKey)}</h2>
              </div>
              
              <div className="remedy-body grid-layout">
                <div className="remedy-section">
                  <div className="section-title">
                    <Droplets size={18} className="icon-terracotta" />
                    <h3>{t('ingredients')}</h3>
                  </div>
                  <ul className="ingredients-list">
                    {remedy.ingredients.map((ing, i) => (
                      <li key={i}>{t(ing)}</li>
                    ))}
                  </ul>
                </div>

                <div className="remedy-section">
                  <div className="section-title">
                    <ListChecks size={18} className="icon-olive" />
                    <h3>{t('instructions')}</h3>
                  </div>
                  <ol className="instructions-list">
                    {remedy.instructions.map((inst, i) => (
                      <li key={i}>{t(inst)}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="remedy-meta">
                <div className="meta-item">
                  <Clock size={16} />
                  <span><strong>{t('dosage')}:</strong> {t(remedy.dosageKey)}</span>
                </div>
                <div className="meta-item warning-item">
                  <AlertCircle size={16} />
                  <span><strong>{t('warning')}:</strong> {t(remedy.warningKey)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConditionView;
