import React, { useState, useEffect } from 'react';

const EditableGrid = ({ organizedData, setOrganizedData, onNext }) => {
  const [editingSection, setEditingSection] = useState(null);
  const [editContent, setEditContent] = useState('');

  // Debug logging
  useEffect(() => {
    console.log('EditableGrid received organizedData:', organizedData);
  }, [organizedData]);

  const sections = [
    {
      key: 'philosophy',
      title: 'Philosophy',
      icon: '🧠',
      description: 'Your worldview, values, and approach to life and work',
      prompt: 'Infuse your philosophy with the quiet power of deliberate action, as Naval might ponder the compounding of efforts.'
    },
    {
      key: 'work',
      title: 'Work Experience',
      icon: '💼',
      description: 'Your professional journey, roles, and achievements',
      prompt: 'Let each role tell a story of growth, leverage, and meaningful contribution to the world.'
    },
    {
      key: 'projects',
      title: 'Key Projects',
      icon: '🚀',
      description: 'Specific projects that showcase your capabilities',
      prompt: 'Each project is a testament to your ability to create value and solve complex problems.'
    },
    {
      key: 'background',
      title: 'Background',
      icon: '📚',
      description: 'Your educational and personal history',
      prompt: 'Your background shapes your perspective - let it inform your unique approach to challenges.'
    },
    {
      key: 'skills',
      title: 'Skills & Competencies',
      icon: '⚡',
      description: 'Your technical and soft skills, competencies',
      prompt: 'Skills are the tools of leverage - showcase how you wield them to create impact.'
    }
  ];

  const startEditing = (sectionKey) => {
    setEditingSection(sectionKey);
    const currentContent = organizedData[sectionKey];
    
    // Handle different content types
    if (typeof currentContent === 'string') {
      setEditContent(currentContent);
    } else if (typeof currentContent === 'object' && currentContent !== null) {
      // If it's an object, convert it to a readable string format
      setEditContent(JSON.stringify(currentContent, null, 2));
    } else {
      setEditContent('');
    }
  };

  const saveEdit = () => {
    if (editingSection) {
      setOrganizedData(prev => ({
        ...prev,
        [editingSection]: editContent
      }));
      setEditingSection(null);
      setEditContent('');
    }
  };

  const cancelEdit = () => {
    setEditingSection(null);
    setEditContent('');
  };

  const renderContent = (content) => {
    if (!content) {
      return (
        <span style={{ fontStyle: 'italic', color: 'var(--color-gray-500)' }}>
          No content available. Click edit to add your content.
        </span>
      );
    }

    if (typeof content === 'string') {
      return content;
    }

    if (typeof content === 'object' && content !== null) {
      // Handle object content by converting to readable format
      try {
        return JSON.stringify(content, null, 2);
      } catch (error) {
        return 'Invalid content format';
      }
    }

    return String(content);
  };

  const renderSection = (section) => {
    const isEditing = editingSection === section.key;
    const content = organizedData[section.key];

    return (
      <div key={section.key} className="grid-item">
        <div className="grid-item-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.5rem' }}>{section.icon}</span>
            <h3 className="grid-item-title">{section.title}</h3>
          </div>
          <p style={{ 
            color: 'var(--color-gray-400)', 
            fontSize: '0.9rem', 
            marginBottom: '1rem',
            fontStyle: 'italic'
          }}>
            {section.description}
          </p>
        </div>

        <div className="grid-item-content">
          {isEditing ? (
            <div>
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="form-textarea"
                style={{ 
                  minHeight: '200px',
                  fontFamily: 'var(--font-serif)',
                  lineHeight: '1.6'
                }}
                placeholder={`Edit your ${section.title.toLowerCase()}...`}
              />
              <div style={{ 
                display: 'flex', 
                gap: '0.5rem', 
                marginTop: '1rem',
                justifyContent: 'flex-end'
              }}>
                <button onClick={saveEdit} className="btn" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
                  <span>✅</span>
                  Save
                </button>
                <button onClick={cancelEdit} className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
                  <span>❌</span>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div style={{
                padding: '1rem',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: '0.5rem',
                border: 'var(--border-subtle)',
                minHeight: '150px',
                fontFamily: 'var(--font-serif)',
                lineHeight: '1.6',
                fontSize: '0.95rem',
                color: 'var(--color-gray-300)',
                whiteSpace: 'pre-wrap',
                overflowWrap: 'break-word'
              }}>
                {renderContent(content)}
              </div>
              <button
                onClick={() => startEditing(section.key)}
                className="btn btn-secondary"
                style={{ 
                  marginTop: '1rem',
                  fontSize: '0.8rem',
                  padding: '0.5rem 1rem',
                  width: '100%'
                }}
              >
                <span>✏️</span>
                Edit {section.title}
              </button>
            </div>
          )}
        </div>

        {!isEditing && (
          <div style={{
            marginTop: '1rem',
            padding: '0.75rem',
            background: 'rgba(255, 255, 255, 0.01)',
            borderRadius: '0.5rem',
            border: 'var(--border-subtle)'
          }}>
            <p style={{ 
              color: 'var(--color-gray-400)', 
              fontSize: '0.8rem', 
              fontStyle: 'italic',
              lineHeight: '1.4'
            }}>
              <span style={{ marginRight: '0.5rem' }}>💡</span>
              {section.prompt}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="component-card fade-in">
      <h2 className="component-title">Organized Wisdom</h2>
      <p className="component-subtitle">
        Your essence has been distilled into structured categories. Review and refine each section to ensure it captures your truth.
      </p>

      <div className="grid-container">
        {sections.map(renderSection)}
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: 'rgba(255, 255, 255, 0.02)', 
        borderRadius: '0.75rem', 
        border: 'var(--border-subtle)',
        textAlign: 'center'
      }}>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-white)' }}>
          <span style={{ marginRight: '0.5rem' }}>🎯</span>
          Ready to Forge Your Letter?
        </h3>
        <p style={{ color: 'var(--color-gray-400)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
          Each section has been organized with philosophical insight. Edit any section that needs refinement, then proceed to craft your cover letter.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={onNext}
            className="btn"
            disabled={editingSection !== null}
          >
            <span>✨</span>
            Proceed to Opportunity
          </button>
          
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="btn btn-secondary"
          >
            <span>📋</span>
            Review All Sections
          </button>
        </div>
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
          Editing Philosophy
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div>
            <h4 style={{ color: 'var(--color-white)', marginBottom: '0.5rem', fontSize: '1rem' }}>
              ✨ Refinement Tips
            </h4>
            <ul style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
              <li>Keep content concise but meaningful</li>
              <li>Use philosophical language that reflects depth</li>
              <li>Focus on impact and value creation</li>
              <li>Maintain authenticity in your voice</li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: 'var(--color-white)', marginBottom: '0.5rem', fontSize: '1rem' }}>
              🎯 Content Structure
            </h4>
            <ul style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
              <li>Philosophy: Your worldview and approach</li>
              <li>Work: Professional journey and achievements</li>
              <li>Projects: Key accomplishments and impact</li>
              <li>Background: Educational and personal history</li>
              <li>Skills: Technical and soft competencies</li>
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '0.5rem' }}>
          <p style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', fontStyle: 'italic' }}>
            <span style={{ marginRight: '0.5rem' }}>🌟</span>
            "The organized mind sees patterns where others see chaos. Let each section reflect the crystalline clarity of your purpose."
          </p>
        </div>
      </div>
    </div>
  );
};

export default EditableGrid;
