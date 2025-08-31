import React, { useState, useEffect } from 'react';

const LetterEditor = ({ generatedLetter, setGeneratedLetter }) => {
  const [content, setContent] = useState(generatedLetter);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setContent(generatedLetter);
  }, [generatedLetter]);

  const handleContentChange = (e) => {
    const newContent = e.target.value;
    setContent(newContent);
    setGeneratedLetter(newContent);
  };

  const formatText = (command) => {
    const textarea = document.getElementById('letter-editor');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    let newText = '';

    switch (command) {
      case 'bold':
        newText = `**${selectedText}**`;
        break;
      case 'italic':
        newText = `*${selectedText}*`;
        break;
      case 'underline':
        newText = `__${selectedText}__`;
        break;
      case 'heading':
        newText = `# ${selectedText}`;
        break;
      case 'subheading':
        newText = `## ${selectedText}`;
        break;
      default:
        return;
    }

    const newContent = content.substring(0, start) + newText + content.substring(end);
    setContent(newContent);
    setGeneratedLetter(newContent);
    
    // Set cursor position after formatting
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + newText.length, start + newText.length);
    }, 0);
  };

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem('philosophicalCoverLetterData', JSON.stringify({
        ...JSON.parse(localStorage.getItem('philosophicalCoverLetterData') || '{}'),
        generatedLetter: content
      }));
      alert('Letter saved successfully!');
    } catch (error) {
      console.error('Error saving letter:', error);
      alert('Error saving letter. Please try again.');
    }
  };

  return (
    <div className="component-card fade-in">
      <h2 className="component-title">Refine Your Essence</h2>
      <p className="component-subtitle">
        Polish the words that carry your truth. Edit with intention, for each word shapes the perception of your essence.
      </p>

      <div className="form-group">
        <label className="form-label">
          <span style={{ marginRight: '0.5rem' }}>✍️</span>
          Your Philosophical Cover Letter
        </label>
        
        {/* Toolbar */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '1rem',
          flexWrap: 'wrap',
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.02)',
          borderRadius: '0.5rem',
          border: 'var(--border-subtle)'
        }}>
          <button
            type="button"
            onClick={() => formatText('bold')}
            className="btn btn-secondary"
            style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            <span>🔤</span>
            Bold
          </button>
          <button
            type="button"
            onClick={() => formatText('italic')}
            className="btn btn-secondary"
            style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            <span>📝</span>
            Italic
          </button>
          <button
            type="button"
            onClick={() => formatText('underline')}
            className="btn btn-secondary"
            style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            <span>📏</span>
            Underline
          </button>
          <button
            type="button"
            onClick={() => formatText('heading')}
            className="btn btn-secondary"
            style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            <span>📋</span>
            Heading
          </button>
          <button
            type="button"
            onClick={() => formatText('subheading')}
            className="btn btn-secondary"
            style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            <span>📄</span>
            Subheading
          </button>
        </div>

        <textarea
          id="letter-editor"
          className="form-textarea"
          value={content}
          onChange={handleContentChange}
          placeholder="Your philosophical cover letter will appear here... Edit with wisdom and intention."
          style={{ 
            minHeight: '500px', 
            fontFamily: 'var(--font-serif)',
            lineHeight: '1.8',
            fontSize: '1.1rem'
          }}
        />
        
        <p style={{ marginTop: '0.75rem', color: 'var(--color-gray-400)', fontSize: '0.95rem', fontStyle: 'italic' }}>
          Use the formatting tools above to emphasize key points. The letter will be saved automatically as you type.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '2rem' }}>
        <button
          onClick={saveToLocalStorage}
          className="btn"
        >
          <span>💾</span>
          Save Letter
        </button>
        <button
          onClick={() => setContent(generatedLetter)}
          className="btn btn-secondary"
        >
          <span>🔄</span>
          Reset Changes
        </button>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: 'rgba(255, 255, 255, 0.02)', 
        borderRadius: '0.75rem', 
        border: 'var(--border-subtle)' 
      }}>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-white)' }}>
          <span style={{ marginRight: '0.5rem' }}>💡</span>
          Editing Wisdom
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div>
            <h4 style={{ color: 'var(--color-white)', marginBottom: '0.5rem', fontSize: '1rem' }}>
              ✨ Formatting Tips
            </h4>
            <ul style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
              <li>Use <strong>bold</strong> for key achievements and skills</li>
              <li>Use <em>italic</em> for philosophical insights</li>
              <li>Use headings to structure your narrative</li>
              <li>Keep paragraphs concise and impactful</li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: 'var(--color-white)', marginBottom: '0.5rem', fontSize: '1rem' }}>
              🎯 Content Guidance
            </h4>
            <ul style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
              <li>Emphasize your unique philosophical approach</li>
              <li>Connect your experience to the role's requirements</li>
              <li>Show how you create value and leverage</li>
              <li>End with a powerful call to action</li>
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '0.5rem' }}>
          <p style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', fontStyle: 'italic' }}>
            <span style={{ marginRight: '0.5rem' }}>🌟</span>
            "The words you choose become the vessel of your intention. Edit with the precision of a philosopher and the clarity of purpose."
          </p>
        </div>
      </div>
    </div>
  );
};

export default LetterEditor;
