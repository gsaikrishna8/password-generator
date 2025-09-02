import React, { useState } from "react";
import "./App.css";
function App() {
  const [password, setPassword] = useState("");
  const [passwordLength, setPasswordLength] = useState(8);
  const [includeUpperCase, setIncludeUpperCase] = useState(false);
  const [includeLowerCase, setIncludeLowerCase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeSymbols, setIncludeSymbols] = useState(true);

  const generatePassword = () => {
    const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerCase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*_-";
    let chars = "";
    if (includeUpperCase) chars += upperCase;
    if (includeLowerCase) chars += lowerCase;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    let finalGeneratedPassword = "";
    for (let i = 0; i < passwordLength; i++) {
      finalGeneratedPassword += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }
    setPassword(finalGeneratedPassword);
  };
  return (
    <div className="password-generator">
      <div className="slider-container">
        <label>
          Character Length
          <input
            type="range"
            min="1"
            max="20"
            value={passwordLength}
            onChange={(e) => setPasswordLength(Number(e.target.value))}
          />
          <span>{passwordLength}</span>
        </label>
      </div>
      <div className="options-container">
        <label>
          <input
            type="checkbox"
            checked={includeUpperCase}
            onChange={(e) => setIncludeUpperCase(e.target.checked)}
          />
          Include UpperCase Letters
        </label>
        <label>
          <input
            type="checkbox"
            checked={includeLowerCase}
            onChange={(e) => setIncludeLowerCase(e.target.checked)}
          />
          Include LowerCase Letters
        </label>
        <label>
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
          />
          Include Numbers
        </label>
        <label>
          <input
            type="checkbox"
            checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}
          />
          Include Symbols
        </label>
      </div>
      <button className="generate-btn" onClick={generatePassword}>
        Generate Password
      </button>
      <div className="password-display">{password}</div>
    </div>
  );
}

export default App;
