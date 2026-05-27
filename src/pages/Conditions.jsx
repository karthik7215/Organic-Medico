import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { conditions } from '../data/mockData';
import { Search, ArrowRight, BookOpen } from 'lucide-react';
import './Conditions.css'; // Re-use Home.css mostly or make generic

const Conditions = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConditions = conditions.filter(c => 
    t(c.nameKey).toLowerCase().includes(searchTerm.toLowerCase()) || 
    t(c.descriptionKey).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="conditions-page">
      <div className="conditions-header text-center animate-fade-in">
        <div className="container">
          <div className="icon-wrapper" style={{ backgroundColor: 'rgba(107, 142, 35, 0.1)', color: 'var(--color-olive)'}}>
            <BookOpen size={32} />
          </div>
          <h1>{t('viewAllConditions')}</h1>
          
          <div className="search-wrapper glass-panel mx-auto" style={{ maxWidth: '600px', marginTop: '30px' }}>
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              className="search-input" 
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <section className="conditions-section container animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="conditions-grid">
          {filteredConditions.map((condition, index) => (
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
        {filteredConditions.length === 0 && (
          <div className="no-results text-center" style={{ paddingTop: '50px', paddingBottom: '100px' }}>
            <p>No condition found for "{searchTerm}"</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Conditions;
