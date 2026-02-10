
import React from 'react';
import PasswordDisplay from './Components/PasswordDisplay';
import PasswordControls from './Components/PasswordControls';
import CharacterOptions from './Components/CharacterOptions';
import { usePasswordGenerator } from './Hooks/usePasswordGenerator';
import './App.css';

function App() {
  const {
    password,
    length,
    options,
    strength,
    copied,
    handleLengthChange,
    handleOptionChange,
    handleCopyPassword,
    handleRegeneratePassword,
  } = usePasswordGenerator();

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Password Generator</h1>
          <p className="subtitle">
            Use our online password generator tool to instantly create a secure, random password.
          </p>
        </header>

        <div className="card">
          <PasswordDisplay
            password={password}
            strength={strength}
            copied={copied}
            onCopy={handleCopyPassword}
            onRegenerate={handleRegeneratePassword}
          />

          <div className="controls-section">
            <PasswordControls
              length={length}
              onLengthChange={handleLengthChange}
            />

            <CharacterOptions
              options={options}
              onOptionChange={handleOptionChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;