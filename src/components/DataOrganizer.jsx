import React, { useEffect } from 'react';
import { callLLM } from '../utils/llmService';

const DataOrganizer = ({ userData, selectedLLM, apiKey, onDataOrganized, isLoading, setIsLoading }) => {
  
  useEffect(() => {
    if (userData && !isLoading) {
      organizeData();
    }
  }, [userData]);

  const organizeData = async () => {
    if (!userData) return;

    setIsLoading(true);
    
    try {
      let prompt;
      
      // Check if userData has rawText (paragraph mode) or is structured JSON
      if (userData.rawText) {
        // Paragraph mode - organize random text into structured categories
        prompt = `Analyze this narrative text and organize it into structured philosophical categories. 

RAW NARRATIVE:
${userData.rawText}

INSTRUCTIONS:
Please analyze this narrative and extract the person's information, organizing it into these specific categories with profound philosophical insights:

1. PHILOSOPHY: Extract their worldview, values, and approach to life and work. Make it philosophical and reflective, in the style of Naval Ravikant - focusing on first principles, leverage, and personal sovereignty.

2. WORK: Organize their professional journey, roles, and achievements into a coherent narrative.

3. PROJECTS: Identify and describe their key projects and achievements, focusing on impact and significance.

4. BACKGROUND: Extract their educational and personal history that shapes their perspective.

5. SKILLS: Identify their technical and soft skills, competencies, and areas of expertise.

Return the result as a JSON object with these exact keys:
- philosophy: A refined philosophical statement about their worldview
- work: Organized work history and experience
- projects: Key projects and achievements
- background: Educational and personal background
- skills: Technical and soft skills

Make each section concise but meaningful, avoiding fluff and focusing on substance. Use philosophical language that reflects deep understanding and wisdom.`;
      } else {
        // JSON mode - refine existing structured data
        prompt = `Organize this raw JSON data into structured categories: Philosophy, Work History, Projects, Background, Skills. 

Raw data: ${JSON.stringify(userData)}

Please analyze the content and organize it into these specific categories. For each category, provide a concise yet profound summary that captures the essence of the person's experience and philosophy. Make the content philosophical and reflective, in the style of Naval Ravikant - focusing on first principles, leverage, and personal sovereignty.

Return the result as a JSON object with these exact keys:
- philosophy: A refined philosophical statement
- work: Organized work history and experience
- projects: Key projects and achievements
- background: Educational and personal background
- skills: Technical and soft skills

Make each section concise but meaningful, avoiding fluff and focusing on substance.`;
      }

      const response = await callLLM(selectedLLM, apiKey, prompt);
      
      if (response) {
        try {
          // Try to parse the response as JSON
          const organizedData = JSON.parse(response);
          
          // Ensure all values are strings to avoid React rendering issues
          const cleanedData = {};
          Object.keys(organizedData).forEach(key => {
            if (typeof organizedData[key] === 'string') {
              cleanedData[key] = organizedData[key];
            } else if (typeof organizedData[key] === 'object' && organizedData[key] !== null) {
              // Convert objects to JSON strings for display
              cleanedData[key] = JSON.stringify(organizedData[key], null, 2);
            } else {
              cleanedData[key] = String(organizedData[key] || '');
            }
          });
          
          onDataOrganized(cleanedData);
        } catch (parseError) {
          // If parsing fails, try to extract JSON from the response
          const jsonMatch = response.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            try {
              const organizedData = JSON.parse(jsonMatch[0]);
              
              // Ensure all values are strings
              const cleanedData = {};
              Object.keys(organizedData).forEach(key => {
                if (typeof organizedData[key] === 'string') {
                  cleanedData[key] = organizedData[key];
                } else if (typeof organizedData[key] === 'object' && organizedData[key] !== null) {
                  cleanedData[key] = JSON.stringify(organizedData[key], null, 2);
                } else {
                  cleanedData[key] = String(organizedData[key] || '');
                }
              });
              
              onDataOrganized(cleanedData);
            } catch (secondParseError) {
              throw new Error('Failed to parse organized data');
            }
          } else {
            throw new Error('Failed to parse organized data');
          }
        }
      }
    } catch (error) {
      console.error('Error organizing data:', error);
      // Fallback to original data if LLM fails
      if (userData.rawText) {
        // For paragraph mode, create a basic structure
        const fallbackData = {
          philosophy: "A philosophical perspective on work and life, focusing on continuous growth and meaningful contribution.",
          work: "Professional experience demonstrating expertise and leadership in their field.",
          projects: "Key projects that showcase technical skills and problem-solving abilities.",
          background: "Educational and personal background that shapes their approach to challenges.",
          skills: "Technical and soft skills that enable effective collaboration and innovation."
        };
        onDataOrganized(fallbackData);
      } else {
        // Convert existing data to string format
        const cleanedData = {};
        Object.keys(userData).forEach(key => {
          if (typeof userData[key] === 'string') {
            cleanedData[key] = userData[key];
          } else if (typeof userData[key] === 'object' && userData[key] !== null) {
            cleanedData[key] = JSON.stringify(userData[key], null, 2);
          } else {
            cleanedData[key] = String(userData[key] || '');
          }
        });
        onDataOrganized(cleanedData);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="component-card fade-in">
        <h2 className="component-title">Distilling Your Essence</h2>
        <p className="component-subtitle">
          The machine contemplates your truth, seeking patterns of profound alignment...
        </p>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: '3rem',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <div className="loading-spinner" style={{ width: '2rem', height: '2rem' }}></div>
          <p style={{ color: 'var(--color-gray-400)', fontStyle: 'italic', textAlign: 'center' }}>
            {userData?.rawText 
              ? "Analyzing your narrative... Extracting wisdom... Organizing essence..."
              : "In the quiet space between chaos and order, wisdom emerges..."
            }
          </p>
        </div>

        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          background: 'rgba(255, 255, 255, 0.02)', 
          borderRadius: '0.75rem', 
          border: 'var(--border-subtle)',
          textAlign: 'center'
        }}>
          <p style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6' }}>
            {userData?.rawText 
              ? "The machine is analyzing your narrative text, extracting key information about your philosophy, work experience, projects, background, and skills. It will organize this into structured wisdom that captures the essence of your journey."
              : "The machine is organizing your structured data into philosophical categories, refining each section to capture the profound insights within your experience."
            }
          </p>
        </div>
      </div>
    );
  }

  return null;
};

export default DataOrganizer;
