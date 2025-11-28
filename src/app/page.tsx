'use client';

import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const validateUrl = (input: string) => {
    if (!input) return false;
    if (!input.startsWith('http://') && !input.startsWith('https://')) {
      return `http://${input}`;
    }
    return input;
  };

  const handleRedirect = () => {
    setError('');
    const target = validateUrl(url);
    if (!target) {
      setError('Please enter a valid URL');
      return;
    }
    window.location.href = target;
  };

  const handleProxy = () => {
    setError('');
    const target = validateUrl(url);
    if (!target) {
      setError('Please enter a valid URL');
      return;
    }
    // Redirect to our proxy API
    window.location.href = `/api/proxy?url=${encodeURIComponent(target)}`;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleRedirect();
    }
  };

  return (
    <main>
      <div className="glass-panel">
        <div>
          <h1 className="title">Gateway</h1>
          <p className="subtitle">Secure Redirect & Proxy Service</p>
        </div>

        <div className="input-group">
          <input
            type="text"
            className="input-field"
            placeholder="Enter destination URL (e.g. google.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        </div>

        {error && <p className="error-msg">{error}</p>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button onClick={handleRedirect} className="btn btn-primary">
            <span>🚀</span> Direct Redirect
          </button>
          
          <button onClick={handleProxy} className="btn btn-secondary">
            <span>🛡️</span> Open via Proxy
          </button>
        </div>
      </div>
    </main>
  );
}
