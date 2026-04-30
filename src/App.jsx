import React, { useState, useMemo } from 'react';
import './index.css';
import { songs as allSongs } from './data/songs';
import { optimizePlaylist } from './utils/knapsack';

import LanguageSelector from './components/LanguageSelector';
import SongLibrary from './components/SongLibrary';
import OptimizationControls from './components/OptimizationControls';
import ResultsPanel from './components/ResultsPanel';

function App() {
  const [selectedLanguages, setSelectedLanguages] = useState(['English']);
  const [selectedPool, setSelectedPool] = useState([]);
  const [availableTime, setAvailableTime] = useState(30);
  const [result, setResult] = useState(null);

  // Filter songs based on selected languages
  const filteredSongs = useMemo(() => {
    if (selectedLanguages.length === 0) return [];
    return allSongs.filter(song => selectedLanguages.includes(song.language));
  }, [selectedLanguages]);

  const toggleLanguage = (lang) => {
    setSelectedLanguages(prev => {
      if (prev.includes(lang)) {
        return prev.filter(l => l !== lang);
      } else {
        return [...prev, lang];
      }
    });
  };

  const toggleSongInPool = (song) => {
    setSelectedPool(prev => {
      const exists = prev.some(s => s.id === song.id);
      if (exists) {
        return prev.filter(s => s.id !== song.id);
      } else {
        return [...prev, song];
      }
    });
  };

  const handleOptimize = () => {
    const optimizationResult = optimizePlaylist(selectedPool, availableTime);
    setResult(optimizationResult);
  };

  const clearResult = () => {
    setResult(null);
  };

  const isGenerateDisabled = selectedPool.length === 0 || availableTime <= 0;

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-glow"></div>
        <div className="header-content">
          <div className="logo-container">
            <div className="logo-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="logo-svg"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
            </div>
            <h1>Play<span className="brand-accent">Wise</span></h1>
          </div>
          <p className="tagline">Crafting the perfect soundtrack for every moment.</p>
        </div>
      </header>

      <main className="main-content">
        <div className="left-panel">
          <LanguageSelector 
            selectedLanguages={selectedLanguages} 
            toggleLanguage={toggleLanguage} 
          />
          
          <SongLibrary 
            songs={filteredSongs} 
            selectedPool={selectedPool}
            toggleSongInPool={toggleSongInPool}
          />
        </div>

        <div className="right-panel">
          <OptimizationControls 
            availableTime={availableTime}
            setAvailableTime={setAvailableTime}
            onOptimize={handleOptimize}
            disabled={isGenerateDisabled}
          />

          {!result && (
            <div className="status-panel glass-panel">
              <div className="status-icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="status-icon"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
              </div>
              <div className="pool-status">
                <h3>Candidate Pool</h3>
                <p className="selected-count">{selectedPool.length} <span className="text-light">songs selected</span></p>
                {selectedPool.length === 0 ? (
                  <p className="hint">Select songs from the library to unlock the magic.</p>
                ) : (
                  <div className="progress-indicator">
                    <div className="pulse-dot"></div>
                    <span>Ready to optimize</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <ResultsPanel 
            result={result} 
            maxTime={availableTime}
            onClear={clearResult}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
