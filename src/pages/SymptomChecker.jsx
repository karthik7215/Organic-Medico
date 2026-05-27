import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { symptoms, calculateSymptomMatch } from '../data/mockData';
import { Activity, Beaker, CheckCircle2 } from 'lucide-react';
import './SymptomChecker.css';

const SymptomChecker = () => {
  const { t } = useLanguage();
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [results, setResults] = useState([]);

  // Clear results if symptoms change to prevent stale views
  useEffect(() => {
    if (results.length > 0) {
      setResults([]);
    }
  }, [selectedSymptoms]);

  const toggleSymptom = (id) => {
    const newSelected = selectedSymptoms.includes(id)
      ? selectedSymptoms.filter(s => s !== id)
      : [...selectedSymptoms, id];
    
    setSelectedSymptoms(newSelected);
  };

  const handleAnalyze = () => {
    if (selectedSymptoms.length > 0) {
      const matchResults = calculateSymptomMatch(selectedSymptoms);
      setResults(matchResults);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="symptom-checker-page container">
      <div className="checker-header text-center animate-fade-in">
        <div className="icon-wrapper">
          <Activity size={32} />
        </div>
        <h1>{t('analyzeSymptoms')}</h1>
        <p>{t('selectSymptoms')}</p>
      </div>

      <div className="checker-layout">
        <div className="symptoms-panel glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="symptoms-grid">
            {symptoms.map(sym => (
              <button
                key={sym.id}
                className={`symptom-pill ${selectedSymptoms.includes(sym.id) ? 'selected' : ''}`}
                onClick={() => toggleSymptom(sym.id)}
              >
                {selectedSymptoms.includes(sym.id) && <CheckCircle2 size={18} />}
                {t(sym.labelKey)}
              </button>
            ))}
          </div>

          <div className="checker-action">
            <button 
              className={`btn analyze-btn ${selectedSymptoms.length > 0 ? 'active' : ''}`}
              onClick={handleAnalyze}
              disabled={selectedSymptoms.length === 0}
            >
              <Beaker size={20} />
              {t('analyzeSymptoms')}
            </button>
          </div>
        </div>

        {results.length > 0 && (
          <div className="results-panel animate-fade-in">
            <h2>{t('analysisResults')}</h2>
            <div className="results-list">
              {results.map((result, index) => (
                <div className="result-card glass-panel" key={result.condition.id} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="result-header">
                    <h3>{t(result.condition.nameKey)}</h3>
                    <div className="confidence-badge">
                      <span className="confidence-value">{result.confidence}%</span>
                      <span className="confidence-label">{t('confidence')}</span>
                    </div>
                  </div>
                  
                  <div className="confidence-progress-bar">
                    <div 
                      className="confidence-fill" 
                      style={{ width: `${result.confidence}%` }}
                    ></div>
                  </div>

                  <p className="result-desc">{t(result.condition.descriptionKey)}</p>
                  <div className="result-action">
                    <Link to={`/condition/${result.condition.id}`} className="btn btn-secondary">
                      {t('readMore')}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SymptomChecker;
