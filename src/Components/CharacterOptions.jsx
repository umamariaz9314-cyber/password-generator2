import React from 'react';

const CharacterOptions = ({ options, onOptionChange }) => {
  const optionsList = [
    { key: 'uppercase', label: 'Uppercase' },
    { key: 'lowercase', label: 'Lowercase' },
    { key: 'numbers', label: 'Numbers' },
    { key: 'symbols', label: 'Symbols' },
  ];

  return (
    <div className="character-options">
      <div className="options-label">Characters Used</div>
      
      <div className="options-grid">
        {optionsList.map(({ key, label }) => (
          <label key={key} className="option-item">
            <input
              type="checkbox"
              checked={options[key]}
              onChange={() => onOptionChange(key)}
              className="option-checkbox"
            />
            <span className="option-label">{label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default CharacterOptions;