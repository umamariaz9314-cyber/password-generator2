import React from 'react';

const PasswordControls = ({ length, onLengthChange }) => {
  return (
    <div className="password-controls">
      <div className="control-header">
        <span className="control-label">Password Length</span>
        <span className="control-value">{length}</span>
      </div>
      
      <input
        type="range"
        min="6"
        max="32"
        value={length}
        onChange={(e) => onLengthChange(Number(e.target.value))}
        className="slider"
      />
    </div>
  );
};

export default PasswordControls;