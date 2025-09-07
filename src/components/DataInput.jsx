import React, { useState, useEffect } from 'react';

const DataInput = ({ userData, setUserData, onNext }) => {
  const [inputText, setInputText] = useState(userData?.rawText || '');
  const [inputMode, setInputMode] = useState('paragraph');
  const [error, setError] = useState('');

  // Update inputText when userData changes (e.g., from localStorage)
  useEffect(() => {
    if (userData?.rawText) {
      setInputText(userData.rawText);
    }
  }, [userData]);

  const exampleParagraph = `Anjan Diyora
github.com/anjan50 | linkedin.com/in/anjandiyora | anjandiyora.tech | diyoraanjan@gmail.com | (919) 527 4100

Summary
Software Engineer with 3+ years building scalable microservices and cloud-native products across React/Next.js, Spring Boot/Node.js, and Python. Ship to AWS/GCP with Docker/Kubernetes, Terraform, and CI/CD. Hands-on in HIPAA healthcare claims portals and fintech risk analytics; LLM/RAG systems using LangChain, PyTorch, SageMaker and Vertex AI. Strengths in performance tuning, observability, and data pipelines (Kafka/Redis), plus pragmatic cost optimization and product focus.

Experience
SVTronics, Inc. | Software Analyst	Dallas, TX | Jun 2025 – Current
Developed automated Python scripts for PCB circuit validation, integrating real-time test results with internal ERP system; reduced manual testing time by 40% and improved overall hardware debugging accuracy.

Projects & Research
ResAI - AI-Powered Resume Builder | Next.js, TypeScript, Gemini API, Claude API, ChatGPT API, AI Integration	
Multi-AI integration (Gemini, Claude, ChatGPT) for precision-crafted resumes, bridging opportunity gaps.

Skills
Programming Languages: Java, Python, JavaScript, TypeScript, C++, Go
Frameworks & Libraries: Spring Boot, Angular, React, Node.js, Flask, Next.js, Tailwind CSS, PyTorch

Education
North Carolina State University 	Raleigh, NC | May 2025
M.S. in Computer Science	GPA: 3.5/4.0`;

  const handleInputChange = (e) => {
    setInputText(e.target.value);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!inputText.trim()) {
      setError('Please provide your information to continue.');
      return;
    }

    if (inputMode === 'json') {
      try {
        const parsed = JSON.parse(inputText);
        setUserData(parsed);
      } catch (error) {
        setError('Invalid JSON format. Please check your syntax or use paragraph mode.');
        return;
      }
    } else {
      // Paragraph mode - store as raw text
      setUserData({ rawText: inputText });
    }

    onNext();
  };

  const loadExample = () => {
    setInputText(exampleParagraph);
    setInputMode('paragraph');
    setError('');
  };

  const clearInput = () => {
    setInputText('');
    setError('');
  };

  return (
    <div className="component-card fade-in">
      <h2 className="component-title">Input Your Information</h2>
      <p className="component-subtitle">
        Share your professional background, experience, and skills. You can paste your resume or provide information in any format - our AI will organize it for you.
      </p>

      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        justifyContent: 'center', 
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        <button
          type="button"
          onClick={() => setInputMode('paragraph')}
          className={`btn ${inputMode === 'paragraph' ? '' : 'btn-secondary'}`}
          style={{ minWidth: '120px' }}
        >
          <span>📝</span>
          Resume Format
        </button>
        <button
          type="button"
          onClick={() => setInputMode('json')}
          className={`btn ${inputMode === 'json' ? '' : 'btn-secondary'}`}
          style={{ minWidth: '120px' }}
        >
          <span>🔧</span>
          JSON Format
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">
            <span style={{ marginRight: '0.5rem' }}>
              {inputMode === 'paragraph' ? '📄' : '🔧'}
            </span>
            {inputMode === 'paragraph' ? 'Your Resume/Information' : 'JSON Data'}
          </label>
          
          <textarea
            className="form-textarea"
            value={inputText}
            onChange={handleInputChange}
            placeholder={
              inputMode === 'paragraph' 
                ? 'Paste your resume, CV, or any information about your background, experience, skills, education, and projects...'
                : '{"philosophy": "Your worldview...", "work": "Professional experience...", "projects": "Key projects...", "background": "Personal background...", "skills": "Technical skills..."}'
            }
            style={{ minHeight: '300px' }}
          />
          
          <p style={{ 
            marginTop: '0.75rem', 
            color: 'var(--color-gray-400)', 
            fontSize: '0.9rem', 
            fontStyle: 'italic' 
          }}>
            {inputMode === 'paragraph' 
              ? 'The AI will analyze and organize your information into structured categories.'
              : 'Provide your information in JSON format with keys like philosophy, work, projects, background, and skills.'
            }
          </p>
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

        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          justifyContent: 'center', 
          flexWrap: 'wrap',
          marginTop: '2rem'
        }}>
          <button type="submit" className="btn">
            <span>✨</span>
            Organize with AI
          </button>
          
          <button
            type="button"
            onClick={loadExample}
            className="btn btn-secondary"
          >
            <span>📋</span>
            Load Example
          </button>
          
          <button
            type="button"
            onClick={clearInput}
            className="btn btn-secondary"
          >
            <span>🗑️</span>
            Clear
          </button>
        </div>
      </form>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: 'rgba(255, 255, 255, 0.02)', 
        borderRadius: '0.75rem', 
        border: 'var(--border-subtle)' 
      }}>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-white)' }}>
          <span style={{ marginRight: '0.5rem' }}>💡</span>
          Tips for Best Results
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div>
            <h4 style={{ color: 'var(--color-white)', marginBottom: '0.5rem', fontSize: '1rem' }}>
              📄 Resume Format (Recommended)
            </h4>
            <ul style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
              <li>Paste your complete resume or CV</li>
              <li>Include all sections: summary, experience, projects, skills</li>
              <li>Add any additional background information</li>
              <li>AI will automatically organize everything</li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: 'var(--color-white)', marginBottom: '0.5rem', fontSize: '1rem' }}>
              🔧 JSON Format (Advanced)
            </h4>
            <ul style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
              <li>Use structured JSON format</li>
              <li>Define categories: philosophy, work, projects, etc.</li>
              <li>More control over organization</li>
              <li>Requires valid JSON syntax</li>
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '0.5rem' }}>
          <p style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', fontStyle: 'italic' }}>
            <span style={{ marginRight: '0.5rem' }}>🌟</span>
            "The more comprehensive your input, the better the AI can craft a personalized cover letter that highlights your unique strengths and experiences."
          </p>
        </div>
      </div>
    </div>
  );
};

export default DataInput;
