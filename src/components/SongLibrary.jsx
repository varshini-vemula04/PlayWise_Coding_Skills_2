import React from 'react';

const SongLibrary = ({ songs, selectedPool, toggleSongInPool }) => {
  if (songs.length === 0) {
    return <div className="empty-state">Select a language to view songs.</div>;
  }

  return (
    <div className="song-library">
      <div className="section-header">
        <h3 className="section-title">2. Build Candidate Pool</h3>
        <span className="subtitle">Select songs to include in the optimization.</span>
      </div>
      
      <div className="song-grid">
        {songs.map((song) => {
          const isSelected = selectedPool.some(s => s.id === song.id);
          return (
            <div 
              key={song.id} 
              className={`song-card ${isSelected ? 'selected' : ''}`}
              onClick={() => toggleSongInPool(song)}
            >
              <div className="song-info">
                <h4>{song.title}</h4>
                <div className="tags">
                  <span className="tag lang-tag">{song.language}</span>
                  <span className="tag duration-tag">{song.duration} mins</span>
                  <span className="tag score-tag">Score: {song.score}</span>
                </div>
              </div>
              <div className="checkbox-wrapper">
                <div className={`custom-checkbox ${isSelected ? 'checked' : ''}`}>
                  {isSelected && <span className="checkmark">✔</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SongLibrary;
