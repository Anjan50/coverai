import React, { useEffect } from 'react';
import { callLLM } from '../utils/llmService';

const LetterGenerator = ({ 
  organizedData, 
  jobDescription, 
  customInstructions, 
  selectedLLM, 
  apiKey, 
  onLetterGenerated, 
  isLoading, 
  setIsLoading 
}) => {

  useEffect(() => {
    if (organizedData && jobDescription && !isLoading) {
      generateLetter();
    }
  }, [organizedData, jobDescription]);

  const generateLetter = async () => {
    if (!organizedData || !jobDescription) return;

    setIsLoading(true);
    
    try {
      const prompt = `Write a personalized cover letter that sounds natural and human, not AI-generated. Make it specific to the company and role.

JOB DESCRIPTION:
${jobDescription}

CANDIDATE'S ORGANIZED DATA:
${JSON.stringify(organizedData, null, 2)}

ADDITIONAL INSTRUCTIONS:
${customInstructions || 'None provided'}

CRITICAL INSTRUCTIONS:
1. **Make it sound human and personal, NOT AI-generated:**
   - Use natural, conversational language
   - Include specific details about why you're excited about THIS company
   - Show genuine passion and enthusiasm
   - Avoid generic, robotic language
   - Make it feel like a real person wrote it

2. **Research and mention the company specifically:**
   - Analyze the job description to understand the company's mission, values, and culture
   - Mention specific aspects of the company that excite you
   - Explain why you're passionate about working for THIS company
   - Connect your background to the company's goals and challenges

3. **Show the right mindset and passion:**
   - Demonstrate genuine enthusiasm for the role and company
   - Show you understand the company's challenges and how you can help
   - Express excitement about the opportunity to grow and contribute
   - Mention specific projects or technologies that align with your interests

4. **Structure the letter naturally:**
   - Start with why you're excited about this specific opportunity
   - Connect your background to the role requirements
   - Show how your experience and mindset align with the company's needs
   - End with enthusiasm about the opportunity to contribute

5. **Key requirements:**
   - Keep it concise but impactful (2-3 paragraphs)
   - Use natural, professional language
   - Show personality and genuine interest
   - Make it specific to this role and company
   - Avoid generic statements that could apply to any job

6. **Tone and style:**
   - Professional but enthusiastic
   - Confident but humble
   - Show you've done your research on the company
   - Demonstrate genuine interest in the role and company mission

7. **Important:**
   - Do not add best regards or sencerly or anything at last of the letter.
   - never use template phrases like "I'm excited to apply for this position and would love the opportunity to contribute to your team." and never use [Your X] in the letter. all requirements should you should assume from the job description and the organized data.
Write a cover letter that sounds like a real person who is genuinely excited about this opportunity and has done their homework on the company. Make it personal, specific, and authentic.
  - never use "–", "—" in letter.
  - all details you have to assume I know want blacks when I need to add stuff in side []
Return only the cover letter text, properly formatted with paragraphs.`;

      const response = await callLLM(selectedLLM, apiKey, prompt);
      
      if (response) {
        onLetterGenerated(response);
      }
    } catch (error) {
      console.error('Error generating letter:', error);
      // Fallback to a basic template if LLM fails
      const fallbackLetter = ` Hiring Team,

I'm excited to apply for this position and would love the opportunity to contribute to your team.

[Your cover letter could not be generated due to a technical issue. Please try again or proceed to edit manually.]

Best regards,
[Your Name]`;
      
      onLetterGenerated(fallbackLetter);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="component-card fade-in">
        <h2 className="component-title">Crafting Your Cover Letter</h2>
        <p className="component-subtitle">
          Analyzing the opportunity and creating a personalized cover letter that showcases your passion and fit...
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
            "Creating a personalized cover letter that shows your genuine interest and passion..."
            <br />
            <span style={{ fontSize: '0.9rem', marginTop: '0.5rem', display: 'block' }}>
              Researching the company... Analyzing the role... Crafting your story...
            </span>
          </p>
        </div>

        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          background: 'rgba(255, 255, 255, 0.02)', 
          borderRadius: '0.5rem', 
          border: 'var(--border-subtle)',
          textAlign: 'center'
        }}>
          <p style={{ color: 'var(--color-gray-400)', fontSize: '0.9rem', lineHeight: '1.6' }}>
            We're analyzing the job description to understand the company's mission and culture, 
            then crafting a personalized cover letter that shows your genuine interest and 
            how your background aligns with their needs.
          </p>
        </div>
      </div>
    );
  }

  return null;
};

export default LetterGenerator;
