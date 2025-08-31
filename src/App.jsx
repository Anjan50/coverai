import React, { useState, useEffect } from 'react';
import './App.css';
import AppWrapper from './components/AppWrapper';
import DataInput from './components/DataInput';
import LLMSelector from './components/LLMSelector';
import DataOrganizer from './components/DataOrganizer';
import EditableGrid from './components/EditableGrid';
import JobInput from './components/JobInput';
import LetterGenerator from './components/LetterGenerator';
import LetterEditor from './components/LetterEditor';
import DownloadButton from './components/DownloadButton';

const philosophicalQuotes = [
  "The cover letter is not a plea, but a declaration of inevitable fit.",
  "In the vast expanse of possibilities, this role calls to my core pursuit of creation.",
  "Words are the vessels of intention; let them carry your essence with precision.",
  "The machine distills the chaos of experience into crystalline purpose.",
  "Reflect on your journey; let wisdom guide your narrative.",
  "Craft your essence into words that resonate with the cosmos of opportunity.",
  "In the flux of creation, an error arose—reflect and try anew.",
  "The grid of experience reveals patterns of profound alignment.",
  "Each keystroke is a meditation on purpose and possibility.",
  "The philosopher's cover letter speaks not of what you are, but what you become.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work.",
  "The only way to do great work is to love what you do.",
  "Innovation distinguishes between a leader and a follower.",
  "The best way to predict the future is to invent it.",
  "Technology is best when it brings people together.",
  "The art of communication is the language of leadership.",
  "Excellence is never an accident. It is always the result of high intention, sincere effort, and intelligent execution.",
  "The difference between the impossible and the possible lies in determination.",
  "Your time is limited, don't waste it living someone else's life.",
  "The journey of a thousand miles begins with one step.",
  "What you get by achieving your goals is not as important as what you become by achieving your goals.",
  "The only limit to our realization of tomorrow will be our doubts of today.",
  "Success is walking from failure to failure with no loss of enthusiasm.",
  "The greatest glory in living lies not in never falling, but in rising every time we fall.",
  "It does not matter how slowly you go as long as you do not stop.",
  "The mind is everything. What you think you become.",
  "Quality is not an act, it is a habit.",
  "The way to get started is to quit talking and begin doing."
];

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [userData, setUserData] = useState(null);
  const [organizedData, setOrganizedData] = useState(null);
  const [selectedLLM, setSelectedLLM] = useState('gemini');
  const [apiKey, setApiKey] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [customInstructions, setCustomInstructions] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuote, setCurrentQuote] = useState('');

  useEffect(() => {
    try {
      const savedData = localStorage.getItem('philosophicalCoverLetterData');
      if (savedData) {
        const parsed = JSON.parse(savedData);
        setUserData(parsed.userData || null);
        setOrganizedData(parsed.organizedData || null);
        setSelectedLLM(parsed.selectedLLM || 'gemini');
        setApiKey(parsed.apiKey || '');
        setJobDescription(parsed.jobDescription || '');
        setCustomInstructions(parsed.customInstructions || '');
        setGeneratedLetter(parsed.generatedLetter || '');
        
        if (parsed.generatedLetter) {
          setCurrentStep(6);
        } else if (parsed.jobDescription) {
          setCurrentStep(4);
        } else if (parsed.organizedData) {
          setCurrentStep(3);
        } else if (parsed.userData) {
          setCurrentStep(2);
        } else if (parsed.apiKey) {
          setCurrentStep(2);
        }
      }
    } catch (error) {
      console.error('Error loading saved data:', error);
      localStorage.removeItem('philosophicalCoverLetterData');
    }

    setCurrentQuote(philosophicalQuotes[Math.floor(Math.random() * philosophicalQuotes.length)]);
  }, []);

  useEffect(() => {
    try {
      const dataToSave = {
        userData,
        organizedData,
        selectedLLM,
        apiKey,
        jobDescription,
        customInstructions,
        generatedLetter,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem('philosophicalCoverLetterData', JSON.stringify(dataToSave));
    } catch (error) {
      console.error('Error saving data to localStorage:', error);
    }
  }, [userData, organizedData, selectedLLM, apiKey, jobDescription, customInstructions, generatedLetter]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote(philosophicalQuotes[Math.floor(Math.random() * philosophicalQuotes.length)]);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleDataOrganized = (organized) => {
    setOrganizedData(organized);
    setCurrentStep(3);
  };

  const handleLetterGenerated = (letter) => {
    setGeneratedLetter(letter);
    setCurrentStep(6);
  };

  // Handle loading saved letter
  const handleLoadSavedLetter = (savedLetter) => {
    setGeneratedLetter(savedLetter.content);
    setJobDescription(savedLetter.jobDescription || '');
    setOrganizedData(savedLetter.organizedData || null);
    setCurrentStep(6);
  };

  const clearAllData = () => {
    setUserData(null);
    setOrganizedData(null);
    setJobDescription('');
    setCustomInstructions('');
    setGeneratedLetter('');
    setCurrentStep(1);
    localStorage.removeItem('philosophicalCoverLetterData');
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="step-container">
            <LLMSelector 
              selectedLLM={selectedLLM}
              setSelectedLLM={setSelectedLLM}
              apiKey={apiKey}
              setApiKey={setApiKey}
              onNext={() => setCurrentStep(2)}
            />
          </div>
        );
      case 2:
        return (
          <div className="step-container">
            <DataInput 
              userData={userData}
              setUserData={setUserData}
              onNext={() => setCurrentStep(3)}
            />
          </div>
        );
      case 3:
        return (
          <div className="step-container">
            <DataOrganizer 
              userData={userData}
              selectedLLM={selectedLLM}
              apiKey={apiKey}
              onDataOrganized={handleDataOrganized}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
            {organizedData && (
              <EditableGrid 
                organizedData={organizedData}
                setOrganizedData={setOrganizedData}
                onNext={() => setCurrentStep(4)}
              />
            )}
          </div>
        );
      case 4:
        return (
          <div className="step-container">
            <JobInput 
              jobDescription={jobDescription}
              setJobDescription={setJobDescription}
              customInstructions={customInstructions}
              setCustomInstructions={setCustomInstructions}
              onNext={() => setCurrentStep(5)}
            />
          </div>
        );
      case 5:
        return (
          <div className="step-container">
            <LetterGenerator 
              organizedData={organizedData}
              jobDescription={jobDescription}
              customInstructions={customInstructions}
              selectedLLM={selectedLLM}
              apiKey={apiKey}
              onLetterGenerated={handleLetterGenerated}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          </div>
        );
      case 6:
        return (
          <div className="step-container">
            <LetterEditor 
              generatedLetter={generatedLetter}
              setGeneratedLetter={setGeneratedLetter}
            />
            <DownloadButton 
              letter={generatedLetter}
              organizedData={organizedData}
              jobDescription={jobDescription}
              onLoadSavedLetter={handleLoadSavedLetter}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AppWrapper>
      <div className="app">
        <header className="app-header">
          <h1 className="app-title">AI Cover Letter Generator</h1>
          <p className="app-subtitle">Transform your resume into a professional cover letter with AI assistance</p>
        </header>

        <nav className="app-navigation">
          <div className="nav-steps">
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <button
                key={step}
                className={`nav-step ${currentStep >= step ? 'active' : ''}`}
                onClick={() => setCurrentStep(step)}
              >
                {step === 1 && 'Setup'}
                {step === 2 && 'Input Data'}
                {step === 3 && 'Organize'}
                {step === 4 && 'Job Details'}
                {step === 5 && 'Generate'}
                {step === 6 && 'Edit & Download'}
              </button>
            ))}
          </div>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            marginTop: '1rem' 
          }}>
            <button
              onClick={clearAllData}
              className="btn btn-secondary"
              style={{ 
                fontSize: '0.8rem', 
                padding: '0.5rem 1rem',
                opacity: 0.7
              }}
            >
              <span>🗑️</span>
              Clear All Data
            </button>
          </div>
        </nav>

        <main className="app-main">
          {renderCurrentStep()}
        </main>

        <footer className="app-footer">
          <div className="philosophical-quote">
            "{currentQuote}"
          </div>
        </footer>
      </div>
    </AppWrapper>
  );
}

export default App;
