import React from 'react';

const languages = ['English', 'Telugu', 'Hindi', 'Tamil'];

const LanguageSelector = ({ selectedLanguages, toggleLanguage }) => {
  return (
    <div className="language-selector">
      <h3 className="section-title">1. Select Languages</h3>
      <div className="chips-container">
        {languages.map((lang) => {
          const isSelected = selectedLanguages.includes(lang);
          return (
            <button
              key={lang}
              className={`chip ${isSelected ? 'active' : ''}`}
              onClick={() => toggleLanguage(lang)}
            >
              {lang}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LanguageSelector;
