import React from 'react';

const PasswordDisplay = ({ password, strength, copied, onCopy, onRegenerate }) => {
  const getStrengthLabel = () => {
    if (strength >= 75) return 'Strong';
    if (strength >= 50) return 'Medium';
    return 'Weak';
  };

  const getStrengthColor = () => {
    if (strength >= 75) return '#22c55e';
    if (strength >= 50) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="password-display-container">
      <div className="password-box">
        <div className="password-text">{password}</div>
        <div className="password-actions">
          <button 
            className="icon-button" 
            onClick={onRegenerate}
            title="Regenerate"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <button 
            className={`copy-button ${copied ? 'copied' : ''}`}
            onClick={onCopy}
          >
            {copied ? 'Copied!' : 'Copy password'}
          </button>
        </div>
      </div>
      
      <div className="strength-indicator">
        <div 
          className="strength-bar" 
          style={{ 
            width: `${strength}%`,
            backgroundColor: getStrengthColor()
          }}
        />
      </div>
      
      <div className="strength-label" style={{ color: getStrengthColor() }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C9.243 2 7 4.243 7 7v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7c0-2.757-2.243-5-5-5zM9 7c0-1.654 1.346-3 3-3s3 1.346 3 3v3H9V7z"/>
        </svg>
        {getStrengthLabel()}
      </div>
    </div>
  );
};

export default PasswordDisplay;