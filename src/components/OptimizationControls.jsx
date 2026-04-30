import React from 'react';

const OptimizationControls = ({ availableTime, setAvailableTime, onOptimize, disabled }) => {
  return (
    <div className="optimization-controls">
      <div className="time-input-section">
        <h3 className="section-title">3. Set Available Time</h3>
        <div className="slider-container">
          <input 
            type="range" 
            min="5" 
            max="120" 
            step="1"
            value={availableTime} 
            onChange={(e) => setAvailableTime(parseInt(e.target.value, 10))} 
            className="time-slider"
          />
          <div className="time-display">
            <span className="time-value">{availableTime}</span> minutes
          </div>
        </div>
      </div>
      
      <button 
        className="btn-primary optimize-btn"
        onClick={onOptimize}
        disabled={disabled}
      >
        <span className="icon">✨</span> Generate Playlist
      </button>
    </div>
  );
};

export default OptimizationControls;
