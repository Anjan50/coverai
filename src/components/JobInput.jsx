import React, { useState } from 'react';

const JobInput = ({ jobDescription, setJobDescription, customInstructions, setCustomInstructions, onNext, isQuickStart = false }) => {
  const [error, setError] = useState('');

  const exampleJobDescription = `Senior Software Engineer - AI/ML Team

We are seeking a Senior Software Engineer to join our AI/ML team. You will be responsible for designing and implementing scalable machine learning systems, collaborating with cross-functional teams, and driving technical decisions that impact millions of users.

Requirements:
- 5+ years of experience in software engineering
- Strong background in Python, machine learning frameworks (TensorFlow, PyTorch)
- Experience with distributed systems and cloud platforms (AWS, GCP)
- Excellent problem-solving skills and ability to work in fast-paced environments
- Strong communication skills and experience mentoring junior engineers

Responsibilities:
- Design and implement ML pipelines and infrastructure
- Collaborate with data scientists and product teams
- Optimize system performance and scalability
- Contribute to technical architecture decisions
- Mentor junior engineers and promote best practices

Our company values innovation, collaboration, and continuous learning. We believe in leveraging technology to solve complex problems and create meaningful impact.`;

  const exampleInstructions = "Emphasize my philosophical alignment with innovation and my belief in the power of deliberate creation. Highlight my experience with distributed systems and my approach to mentoring others. Connect my background in philosophy to my technical decision-making process.";

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!jobDescription.trim()) {
      setError('The opportunity description cannot be empty. Share the vessel that calls to your essence.');
      return;
    }

    setError('');
    onNext();
  };

  const loadExampleJob = () => {
    setJobDescription(exampleJobDescription);
    setError('');
  };

  const loadExampleInstructions = () => {
    setCustomInstructions(exampleInstructions);
  };

  const clearAll = () => {
    setJobDescription('');
    setCustomInstructions('');
    setError('');
  };

  return (
    <div className="component-card fade-in">
      <h2 className="component-title">The Opportunity That Calls</h2>
      <p className="component-subtitle">
        Share the vessel of possibility that resonates with your essence. 
        Let the machine understand the alignment between your truth and this opportunity.
      </p>

      {isQuickStart && (
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 255, 0, 0.1)',
          border: '1px solid rgba(0, 255, 0, 0.3)',
          borderRadius: '0.75rem',
          color: '#51cf66',
          marginBottom: '1.5rem',
          fontStyle: 'italic',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span>⚡</span>
          <strong>Quick Start Mode:</strong> Your personal data and API key are already saved. Just enter the job details below to generate a new cover letter!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">The Vessel of Opportunity</label>
          <textarea
            className="form-textarea"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here... Let the machine witness the requirements and context of this opportunity."
            style={{ minHeight: '250px' }}
          />
          <p className="form-hint" style={{ marginTop: '0.5rem', color: 'var(--color-gray-400)', fontSize: '0.9rem' }}>
            The machine will analyze this description to understand the role, company culture, and requirements.
          </p>
        </div>

        <div className="form-group">
          <label className="form-label">Additional Instructions for the Forge</label>
          <textarea
            className="form-textarea"
            value={customInstructions}
            onChange={(e) => setCustomInstructions(e.target.value)}
            placeholder="Optional: Provide specific guidance for the cover letter generation. For example: 'Emphasize my philosophical alignment with innovation' or 'Highlight my experience with distributed systems'"
            style={{ minHeight: '120px' }}
          />
          <p className="form-hint" style={{ marginTop: '0.5rem', color: 'var(--color-gray-400)', fontSize: '0.9rem' }}>
            These instructions will guide the machine in crafting your cover letter with specific emphasis and tone.
          </p>
        </div>

        {error && (
          <div style={{
            padding: '1rem',
            background: 'rgba(255, 0, 0, 0.1)',
            border: '1px solid rgba(255, 0, 0, 0.3)',
            borderRadius: '0.5rem',
            color: '#ff6b6b',
            marginBottom: '1.5rem',
            fontStyle: 'italic'
          }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button type="submit" className="btn">
            Forge the Letter
          </button>
          <button
            type="button"
            onClick={loadExampleJob}
            className="btn btn-secondary"
          >
            Witness Example Job
          </button>
          <button
            type="button"
            onClick={loadExampleInstructions}
            className="btn btn-secondary"
          >
            Witness Example Instructions
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="btn btn-secondary"
          >
            Clear Vessels
          </button>
        </div>
      </form>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: 'rgba(255, 255, 255, 0.02)', 
        borderRadius: '0.5rem', 
        border: 'var(--border-subtle)' 
      }}>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-white)' }}>
          The Art of Alignment
        </h3>
        <p style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6' }}>
          The machine will conduct deep research on the job description, analyzing:
        </p>
        <ul style={{ marginTop: '1rem', color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
          <li><strong>Core Requirements:</strong> Technical skills, experience levels, and qualifications</li>
          <li><strong>Company Context:</strong> Culture, values, and industry positioning</li>
          <li><strong>Role Dynamics:</strong> Responsibilities, team structure, and growth opportunities</li>
          <li><strong>Philosophical Undertones:</strong> The deeper meaning and purpose of the role</li>
        </ul>
        <p style={{ marginTop: '1rem', color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', fontStyle: 'italic' }}>
          Then it will weave your essence into a cover letter that speaks not of what you are, but what you become in alignment with this opportunity.
        </p>
      </div>
    </div>
  );
};

export default JobInput;
