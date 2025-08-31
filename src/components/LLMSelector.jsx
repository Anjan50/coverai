import React, { useState } from 'react';

const LLMSelector = ({ selectedLLM, setSelectedLLM, apiKey, setApiKey, onNext }) => {
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState('');

  const llmOptions = [
    {
      id: 'gemini',
      name: 'Gemini (Google AI Studio)',
      description: 'The crystalline mind of Google, reflecting patterns of human thought.',
      placeholder: 'AIza...',
      instructions: [
        'Go to https://makersuite.google.com/app/apikey',
        'Sign in with your Google account',
        'Click "Create API Key"',
        'Copy the generated key',
        'Paste it here and test the connection'
      ],
      warning: 'Note: Gemini models may have regional restrictions. If you encounter issues, try using ChatGPT or Claude instead.'
    },
    {
      id: 'openai',
      name: 'ChatGPT (OpenAI)',
      description: 'The vessel of artificial wisdom, refined through countless conversations.',
      placeholder: 'sk-...',
      instructions: [
        'Go to https://platform.openai.com/api-keys',
        'Sign in or create an account',
        'Click "Create new secret key"',
        'Copy the generated key (starts with "sk-")',
        'Paste it here and test the connection'
      ],
      warning: 'Note: You need credits in your OpenAI account for the API to work.'
    },
    {
      id: 'claude',
      name: 'Claude (Anthropic)',
      description: 'The thoughtful companion, weaving insights with measured precision.',
      placeholder: 'sk-ant-...',
      instructions: [
        'Go to https://console.anthropic.com/',
        'Sign in or create an account',
        'Navigate to API Keys section',
        'Click "Create Key"',
        'Copy the generated key (starts with "sk-ant-")',
        'Paste it here and test the connection'
      ],
      warning: 'Note: You need credits in your Anthropic account for the API to work.'
    }
  ];

  const selectedOption = llmOptions.find(opt => opt.id === selectedLLM);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!apiKey.trim()) {
      setError('The key to wisdom cannot be empty. Reflect and provide your essence.');
      return;
    }

    // Basic validation for different API key formats
    const keyValidation = {
      openai: /^sk-[a-zA-Z0-9]{32,}$/,
      gemini: /^AIza[a-zA-Z0-9_-]{35}$/,
      claude: /^sk-ant-[a-zA-Z0-9]{32,}$/
    };

    if (!keyValidation[selectedLLM].test(apiKey.trim())) {
      setError('The key appears to be of incorrect form. Verify its authenticity.');
      return;
    }

    setError('');
    onNext();
  };

  const clearApiKey = () => {
    setApiKey('');
    setError('');
  };

  return (
    <div className="component-card fade-in">
      <h2 className="component-title">Choose Your AI Assistant</h2>
      <p className="component-subtitle">
        Select the AI provider that will help organize your data and generate your cover letter. 
        Each offers unique capabilities for crafting professional content.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">
            <span style={{ marginRight: '0.5rem' }}>🔑</span>
            AI Provider
          </label>
          <select
            className="form-select"
            value={selectedLLM}
            onChange={(e) => setSelectedLLM(e.target.value)}
          >
            {llmOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name} {option.id === 'gemini' ? '(Recommended)' : ''}
              </option>
            ))}
          </select>
          <p style={{ marginTop: '0.75rem', color: 'var(--color-gray-400)', fontSize: '0.95rem', fontStyle: 'italic' }}>
            {selectedOption?.description}
          </p>
        </div>

        <div className="form-group">
          <label className="form-label">
            <span style={{ marginRight: '0.5rem' }}>🔐</span>
            {selectedOption?.name} API Key *
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type={showKey ? 'text' : 'password'}
              className="form-input"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={selectedOption?.placeholder}
              style={{ paddingRight: '4rem' }}
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--color-gray-400)',
                cursor: 'pointer',
                fontSize: '0.9rem',
                padding: '0.5rem',
                borderRadius: '0.25rem',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--color-white)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--color-gray-400)'}
            >
              {showKey ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        <div className="api-security">
          <span>🔒</span>
          Your API key is stored locally and never sent to our servers.
        </div>

        <div className="api-instructions">
          <h3>
            <span>📋</span>
            How to get your API key:
          </h3>
          <ol>
            {selectedOption?.instructions.map((instruction, index) => (
              <li key={index}>
                {instruction.includes('http') ? (
                  <>
                    {instruction.split('http')[0]}
                    <a href={`http${instruction.split('http')[1]}`} target="_blank" rel="noopener noreferrer">
                      http{instruction.split('http')[1]}
                    </a>
                  </>
                ) : (
                  instruction
                )}
              </li>
            ))}
          </ol>
          
          <div className="api-warning">
            <span>⚠️</span>
            {selectedOption?.warning}
          </div>
        </div>

        {error && (
          <div style={{
            padding: '1rem',
            background: 'rgba(255, 0, 0, 0.1)',
            border: '1px solid rgba(255, 0, 0, 0.3)',
            borderRadius: '0.75rem',
            color: '#ff6b6b',
            marginBottom: '1.5rem',
            fontStyle: 'italic',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>❌</span>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '2rem' }}>
          <button type="submit" className="btn">
            <span>✨</span>
            Continue to Data Input
          </button>
          <button
            type="button"
            onClick={clearApiKey}
            className="btn btn-secondary"
          >
            <span>🗑️</span>
            Clear API Key
          </button>
        </div>
      </form>
    </div>
  );
};

export default LLMSelector;
