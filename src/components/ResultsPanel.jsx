import React from 'react';

const ResultsPanel = ({ result, maxTime, onClear }) => {
  if (!result) return null;

  const { selected, notSelected, totalScore, totalDuration, efficiency } = result;

  return (
    <div className="results-panel slide-up">
      <div className="results-header">
        <h2>Your Optimized Playlist</h2>
        <button className="btn-secondary clear-btn" onClick={onClear}>Clear Output</button>
      </div>

      <p className="dp-explanation">
        Playlist generated using dynamic programming (0/1 Knapsack) to maximize preference score within your {maxTime}-minute constraint. Time complexity: O(n × W).
      </p>

      <div className="summary-cards">
        <div className="stat-card">
          <span className="stat-label">Time Used</span>
          <span className="stat-value">{totalDuration} / {maxTime} <small>mins</small></span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Remaining Time</span>
          <span className="stat-value">{maxTime - totalDuration} <small>mins</small></span>
        </div>
        <div className="stat-card highlight-stat">
          <span className="stat-label">Total Score</span>
          <span className="stat-value">{totalScore}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Efficiency</span>
          <span className="stat-value">{efficiency}%</span>
        </div>
      </div>

      <div className="progress-container">
        <div 
          className="progress-bar" 
          style={{ width: `${Math.min(100, efficiency)}%` }}
        ></div>
      </div>

      <div className="playlist-sections">
        <div className="selected-section">
          <h3>Selected Songs ({selected.length})</h3>
          {selected.length === 0 ? (
            <div className="empty-state">No songs could fit in the given time.</div>
          ) : (
            <div className="song-list">
              {selected.map((song, index) => (
                <div key={song.id} className="result-card selected-item fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="song-detail">
                    <span className="song-index">{index + 1}</span>
                    <div className="song-info-sm">
                      <h4>{song.title}</h4>
                      <span className="subtext">{song.language}</span>
                    </div>
                  </div>
                  <div className="song-stats-sm">
                    <span className="badge duration">{song.duration}m</span>
                    <span className="badge score">⭐ {song.score}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {notSelected.length > 0 && (
          <div className="omitted-section">
            <h3>Omitted Songs ({notSelected.length})</h3>
            <div className="song-list dimmed">
              {notSelected.map((song) => (
                <div key={song.id} className="result-card omitted-item">
                  <div className="song-info-sm">
                    <h4>{song.title}</h4>
                  </div>
                  <div className="song-stats-sm">
                    <span className="badge duration">{song.duration}m</span>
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

export default ResultsPanel;
