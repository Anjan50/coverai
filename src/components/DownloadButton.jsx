import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';

const DownloadButton = ({ letter, organizedData, jobDescription, onLoadSavedLetter }) => {
  const [companyName, setCompanyName] = useState('');
  const [customFileName, setCustomFileName] = useState('');
  const [savedLetters, setSavedLetters] = useState([]);
  const [showSavedLetters, setShowSavedLetters] = useState(false);

  // Load saved letters from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('savedCoverLetters');
    console.log('Loading saved letters from localStorage:', saved);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        console.log('Parsed saved letters:', parsed);
        setSavedLetters(parsed);
      } catch (error) {
        console.error('Error loading saved letters:', error);
      }
    } else {
      console.log('No saved letters found in localStorage');
    }
  }, []);

  // Save letter to localStorage
  const saveLetter = () => {
    if (!letter || !letter.trim()) {
      alert('No letter content to save. Please generate a cover letter first.');
      return;
    }

    const newLetter = {
      id: Date.now(),
      title: customFileName.trim() || `Cover Letter - ${companyName || 'Company'}`,
      companyName: companyName.trim(),
      content: letter,
      jobDescription: jobDescription,
      organizedData: organizedData,
      createdAt: new Date().toISOString(),
      fileName: customFileName.trim() || `Anjan_cover_${(companyName || 'company').replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().split('T')[0]}.pdf`
    };

    console.log('Saving new letter:', newLetter);
    const updatedLetters = [newLetter, ...savedLetters];
    console.log('Updated letters array:', updatedLetters);
    setSavedLetters(updatedLetters);
    localStorage.setItem('savedCoverLetters', JSON.stringify(updatedLetters));
    console.log('Saved to localStorage successfully');
    alert('Cover letter saved successfully!');
  };

  // Delete saved letter
  const deleteLetter = (id) => {
    const updatedLetters = savedLetters.filter(letter => letter.id !== id);
    setSavedLetters(updatedLetters);
    localStorage.setItem('savedCoverLetters', JSON.stringify(updatedLetters));
  };

  // Load letter from saved
  const loadLetter = (savedLetter) => {
    setCompanyName(savedLetter.companyName || '');
    setCustomFileName(savedLetter.title || '');
    if (onLoadSavedLetter) {
      onLoadSavedLetter(savedLetter);
    }
  };

  const downloadPDF = () => {
    if (!letter || !letter.trim()) {
      alert('No letter content to download. Please generate a cover letter first.');
      return;
    }

    try {
      const doc = new jsPDF();
      
      // Page dimensions
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 25;
      const contentWidth = pageWidth - (2 * margin);
      
      // Extract company name from job description or use custom input
      const extractCompanyName = () => {
        if (companyName.trim()) {
          return companyName.trim();
        }
        
        if (jobDescription) {
          const lines = jobDescription.split('\n');
          for (let line of lines) {
            const lowerLine = line.toLowerCase();
            if (lowerLine.includes('company:') || 
                lowerLine.includes('organization:') ||
                lowerLine.includes('at ') ||
                lowerLine.includes('position at') ||
                lowerLine.includes('role at')) {
              
              let extractedName = '';
              if (lowerLine.includes('company:')) {
                extractedName = line.split('company:')[1]?.trim();
              } else if (lowerLine.includes('organization:')) {
                extractedName = line.split('organization:')[1]?.trim();
              } else if (lowerLine.includes('at ')) {
                extractedName = line.split('at ')[1]?.trim();
                if (extractedName.includes(',')) {
                  extractedName = extractedName.split(',')[0];
                }
                if (extractedName.includes('|')) {
                  extractedName = extractedName.split('|')[0];
                }
              }
              
              if (extractedName) {
                return extractedName;
              }
            }
          }
          
          const jobTitleMatch = jobDescription.match(/(?:Software Engineer|Developer|Analyst|Manager|Lead|Senior|Junior|Full Stack|Frontend|Backend|DevOps|Data|AI|ML|Product|Designer|Architect)\s+(?:at|for|with)\s+([A-Za-z\s&.,]+)/i);
          if (jobTitleMatch) {
            return jobTitleMatch[1].trim();
          }
        }
        return 'Company Name';
      };

      // Extract applicant name from organized data
      const extractApplicantName = () => {
        if (organizedData && organizedData.background) {
          const background = organizedData.background.toLowerCase();
          if (background.includes('i am') || background.includes('my name is')) {
            const match = background.match(/(?:i am|my name is)\s+([a-zA-Z\s]+)/);
            if (match) return match[1].trim();
          }
        }
        return 'Anjan Diyora';
      };

      // Extract hiring manager name if available
      const extractHiringManager = () => {
        if (jobDescription) {
          const lines = jobDescription.split('\n');
          for (let line of lines) {
            const lowerLine = line.toLowerCase();
            if (lowerLine.includes('hiring manager:') || 
                lowerLine.includes('contact:') ||
                lowerLine.includes('manager:')) {
              const match = line.match(/(?:hiring manager|contact|manager):\s*([A-Za-z\s]+)/i);
              if (match) return match[1].trim();
            }
          }
        }
        return null;
      };

      const finalCompanyName = extractCompanyName();
      const applicantName = extractApplicantName();
      const hiringManager = extractHiringManager();
      const today = new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });

      let yPosition = margin;
      let currentPage = 1;

      // Header Section - Compact Layout with consistent font size
      const drawHeader = () => {
        // Applicant's Contact Information (Top Left) - Minimal
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(0, 0, 0);
        doc.text(applicantName, margin, yPosition);
        yPosition += 5;
        doc.text('Masters in Computer Science', margin, yPosition);
        yPosition += 5;
        doc.text('North Carolina State University', margin, yPosition);
        yPosition += 5;
        doc.text('Phone: (919) 527-4100', margin, yPosition);
        yPosition += 5;
        doc.text('Email: diyoraanjan@gmail.com', margin, yPosition);
        yPosition += 8;

        // Date (Top Right)
        doc.text(today, pageWidth - margin, margin, { align: 'right' });

        // Company Information (Below date) - Minimal
        let companyY = margin + 25;
        doc.text(finalCompanyName, pageWidth - margin, companyY, { align: 'right' });
        yPosition = Math.max(yPosition, companyY + 8);

        // Salutation (without "Dear")
        const salutation = hiringManager ? 
          `${hiringManager},` : 
          'Hiring Team,';
        doc.text(salutation, margin, yPosition);
        yPosition += 8;
      };

      // Draw header on first page
      drawHeader();

      // Process the letter content with proper page breaks - All same font size
      const processContent = (content) => {
        const paragraphs = content.split('\n').filter(p => p.trim());
        
        paragraphs.forEach((paragraph, index) => {
          // Check if we need a new page
          if (yPosition > pageHeight - margin - 50) {
            doc.addPage();
            currentPage++;
            yPosition = margin + 20; // Start content below top margin on new page
          }
          
          // Handle different formatting - All with same font size (11pt)
          if (paragraph.startsWith('# ')) {
            // Main heading - same size as body text
            doc.setFontSize(11);
            doc.setFont('helvetica', 'bold');
            const headingText = paragraph.substring(2);
            doc.text(headingText, margin, yPosition);
            yPosition += 5;
          } else if (paragraph.startsWith('## ')) {
            // Subheading - same size as body text
            doc.setFontSize(11);
            doc.setFont('helvetica', 'bold');
            const subheadingText = paragraph.substring(3);
            doc.text(subheadingText, margin, yPosition);
            yPosition += 5;
          } else if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
            // Bold text - same size as body text
            doc.setFontSize(11);
            doc.setFont('helvetica', 'bold');
            const boldText = paragraph.substring(2, paragraph.length - 2);
            doc.text(boldText, margin, yPosition);
            yPosition += 5;
          } else if (paragraph.startsWith('*') && paragraph.endsWith('*')) {
            // Italic text - same size as body text
            doc.setFontSize(11);
            doc.setFont('helvetica', 'italic');
            const italicText = paragraph.substring(1, paragraph.length - 1);
            doc.text(italicText, margin, yPosition);
            yPosition += 5;
          } else {
            // Regular paragraph - handle word wrapping
            doc.setFontSize(11);
            doc.setFont('helvetica', 'normal');
            
            // Split paragraph into lines that fit the page width
            const words = paragraph.split(' ');
            let currentLine = '';
            
            words.forEach((word) => {
              const testLine = currentLine + (currentLine ? ' ' : '') + word;
              const testWidth = doc.getTextWidth(testLine);
              
              if (testWidth > contentWidth) {
                // Add current line
                if (currentLine) {
                  doc.text(currentLine, margin, yPosition);
                  yPosition += 5;
                  
                  // Check if we need a new page
                  if (yPosition > pageHeight - margin - 50) {
                    doc.addPage();
                    currentPage++;
                    yPosition = margin + 20;
                  }
                }
                currentLine = word;
              } else {
                currentLine = testLine;
              }
            });
            
            // Add the last line
            if (currentLine) {
              doc.text(currentLine, margin, yPosition);
              yPosition += 5;
            }
          }
          
          // Add minimal spacing between paragraphs
          if (index < paragraphs.length - 1) {
            yPosition += 3;
          }
        });
      };
      
      // Process the letter content
      processContent(letter);
      
      // Closing - Compact with consistent font size
      yPosition += 6;
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text('Sincerely,', margin, yPosition);
      yPosition += 8;
      doc.text(applicantName, margin, yPosition);
      
      // Generate filename
      const cleanCompanyName = finalCompanyName
        .replace(/[^a-zA-Z0-9\s]/g, '')
        .replace(/\s+/g, '_')
        .toLowerCase();
      
      const timestamp = new Date().toISOString().split('T')[0];
      const defaultFileName = `Anjan_cover_${cleanCompanyName}_${timestamp}.pdf`;
      const finalFileName = customFileName.trim() ? `${customFileName.trim()}.pdf` : defaultFileName;
      
      doc.save(finalFileName);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="component-card fade-in">
      <h2 className="component-title">Download Your Cover Letter</h2>
      <p className="component-subtitle">
        Download your professional cover letter as a PDF with proper formatting and multiple pages if needed.
      </p>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '1.5rem',
        marginTop: '2rem'
      }}>
        <div className="form-group">
          <label className="form-label">
            <span style={{ marginRight: '0.5rem' }}>🏢</span>
            Company Name (Optional)
          </label>
          <input
            type="text"
            className="form-input"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Enter company name or leave blank to auto-detect"
          />
          <p style={{ 
            marginTop: '0.5rem', 
            color: 'var(--color-gray-400)', 
            fontSize: '0.9rem', 
            fontStyle: 'italic' 
          }}>
            Leave blank to auto-detect from job description
          </p>
        </div>

        <div className="form-group">
          <label className="form-label">
            <span style={{ marginRight: '0.5rem' }}>📄</span>
            Custom Filename (Optional)
          </label>
          <input
            type="text"
            className="form-input"
            value={customFileName}
            onChange={(e) => setCustomFileName(e.target.value)}
            placeholder="Enter custom filename or leave blank for auto-naming"
          />
          <p style={{ 
            marginTop: '0.5rem', 
            color: 'var(--color-gray-400)', 
            fontSize: '0.9rem', 
            fontStyle: 'italic' 
          }}>
            Leave blank for automatic naming with timestamp
          </p>
        </div>
      </div>

      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        justifyContent: 'center', 
        flexWrap: 'wrap',
        marginTop: '2rem'
      }}>
        <button
          onClick={downloadPDF}
          className="btn"
          disabled={!letter || !letter.trim()}
        >
          <span>📄</span>
          Download PDF
        </button>
        
        <button
          onClick={saveLetter}
          className="btn btn-secondary"
          disabled={!letter || !letter.trim()}
        >
          <span>💾</span>
          Save Letter
        </button>

        <button
          onClick={() => {
            console.log('Toggle saved letters, current state:', showSavedLetters);
            console.log('Current saved letters:', savedLetters);
            setShowSavedLetters(!showSavedLetters);
          }}
          className="btn btn-secondary"
        >
          <span>📚</span>
          Saved Letters ({savedLetters.length})
        </button>
        
        <button
          onClick={() => window.print()}
          className="btn btn-secondary"
          disabled={!letter || !letter.trim()}
        >
          <span>🖨️</span>
          Print Letter
        </button>
      </div>

      {(!letter || !letter.trim()) && (
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'rgba(255, 0, 0, 0.1)',
          border: '1px solid rgba(255, 0, 0, 0.3)',
          borderRadius: '0.75rem',
          color: '#ff6b6b',
          textAlign: 'center',
          fontStyle: 'italic'
        }}>
          <span>⚠️</span>
          No letter content available. Please generate a cover letter first.
        </div>
      )}

      {/* Saved Letters Table */}
      {showSavedLetters && (
        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          background: 'rgba(255, 255, 255, 0.02)', 
          borderRadius: '0.75rem', 
          border: 'var(--border-subtle)' 
        }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-white)' }}>
            <span style={{ marginRight: '0.5rem' }}>📚</span>
            Saved Cover Letters ({savedLetters.length})
          </h3>
          
          {savedLetters.length === 0 ? (
            <p style={{ color: 'var(--color-gray-400)', textAlign: 'center', fontStyle: 'italic' }}>
              No saved cover letters yet. Generate and save your first letter!
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ 
                width: '100%', 
                borderCollapse: 'collapse',
                color: 'var(--color-white)'
              }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-gray-600)' }}>
                    <th style={{ padding: '0.75rem', textAlign: 'left' }}>Title</th>
                    <th style={{ padding: '0.75rem', textAlign: 'left' }}>Company</th>
                    <th style={{ padding: '0.75rem', textAlign: 'left' }}>Created</th>
                    <th style={{ padding: '0.75rem', textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {savedLetters.map((savedLetter) => (
                    <tr key={savedLetter.id} style={{ borderBottom: '1px solid var(--color-gray-700)' }}>
                      <td style={{ padding: '0.75rem' }}>{savedLetter.title}</td>
                      <td style={{ padding: '0.75rem' }}>{savedLetter.companyName || 'N/A'}</td>
                      <td style={{ padding: '0.75rem' }}>
                        {new Date(savedLetter.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                          <button
                            onClick={() => loadLetter(savedLetter)}
                            className="btn btn-small"
                            style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}
                          >
                            📝 Load
                          </button>
                          <button
                            onClick={() => deleteLetter(savedLetter.id)}
                            className="btn btn-small"
                            style={{ 
                              fontSize: '0.8rem', 
                              padding: '0.25rem 0.5rem',
                              background: 'rgba(255, 0, 0, 0.2)',
                              border: '1px solid rgba(255, 0, 0, 0.3)'
                            }}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: 'rgba(255, 255, 255, 0.02)', 
        borderRadius: '0.75rem', 
        border: 'var(--border-subtle)' 
      }}>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-white)' }}>
          <span style={{ marginRight: '0.5rem' }}>✨</span>
          PDF Features
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div>
            <h4 style={{ color: 'var(--color-white)', marginBottom: '0.5rem', fontSize: '1rem' }}>
              📄 Professional Format
            </h4>
            <ul style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
              <li>Consistent 11pt font size throughout</li>
              <li>Clean, compact layout</li>
              <li>Minimal spacing</li>
              <li>Professional typography</li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: 'var(--color-white)', marginBottom: '0.5rem', fontSize: '1rem' }}>
              💾 Data Persistence
            </h4>
            <ul style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
              <li>Save letters to localStorage</li>
              <li>Editable saved letters table</li>
              <li>Load previous letters</li>
              <li>Automatic data persistence</li>
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '0.5rem' }}>
          <p style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6', fontStyle: 'italic' }}>
            <span style={{ marginRight: '0.5rem' }}>🌟</span>
            "Your cover letter is automatically saved and can be edited anytime. All data persists in your browser's local storage."
          </p>
        </div>
      </div>
    </div>
  );
};

export default DownloadButton;
