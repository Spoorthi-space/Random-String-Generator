import { useState, useCallback, useEffect } from 'react';
import './App.css';

function App() {
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [generatedString, setGeneratedString] = useState('');
  const [copied, setCopied] = useState(false);

  // Character sets
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  // Function to generate random string
  const generateRandomString = useCallback(() => {
    let charset = '';
    if (includeUppercase) charset += uppercase;
    if (includeLowercase) charset += lowercase;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;

    if (charset === '') {
      setGeneratedString('Please select at least one option');
      return;
    }

    let result = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      result += charset[randomIndex];
    }
    setGeneratedString(result);
    setCopied(false); // Reset copy status when new string is generated
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  // Generate string on mount and when dependencies change
  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  // Copy to clipboard
  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(generatedString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [generatedString]);

  return (
    <div className="container">
      <h1>Random String Generator</h1>

      <div className="output">
        <div className="string-display">
          <span>{generatedString || 'Click Generate!'}</span>
          {generatedString && generatedString !== 'Please select at least one option' && (
            <button onClick={copyToClipboard} className="copy-btn">
              {copied ? 'Copied!' : 'Copy'}
            </button>
          )}
        </div>
      </div>

      <div className="controls">
        <div className="control-group">
          <label>Length: {length}</label>
          <input
            type="range"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
            />
            Uppercase (A-Z)
          </label>
          <label>
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={(e) => setIncludeLowercase(e.target.checked)}
            />
            Lowercase (a-z)
          </label>
          <label>
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
            />
            Numbers (0-9)
          </label>
          <label>
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
            />
            Symbols (!@#$%)
          </label>
        </div>

        <button onClick={generateRandomString} className="generate-btn">
          Generate New String
        </button>
      </div>
    </div>
  );
}

export default App;