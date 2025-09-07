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
  const [hasCompletedSetup, setHasCompletedSetup] = useState(false);

  useEffect(() => {
    console.log('App useEffect running - loading from localStorage...');
    
    try {
      const savedData = localStorage.getItem('philosophicalCoverLetterData');
      console.log('Raw localStorage data:', savedData);
      
      if (savedData) {
        const parsed = JSON.parse(savedData);
        console.log('Parsed localStorage data:', parsed);
        
        // Debug logging
        console.log('Loading from localStorage:', {
          userData: !!parsed.userData,
          organizedData: !!parsed.organizedData,
          selectedLLM: parsed.selectedLLM,
          apiKey: !!parsed.apiKey,
          hasCompletedSetup: parsed.hasCompletedSetup,
          fullData: parsed
        });
        
        // Set all state values
        if (parsed.userData) {
          console.log('Setting userData:', parsed.userData);
          setUserData(parsed.userData);
        }
        
        if (parsed.organizedData) {
          console.log('Setting organizedData:', parsed.organizedData);
          setOrganizedData(parsed.organizedData);
        }
        
        if (parsed.selectedLLM) {
          console.log('Setting selectedLLM:', parsed.selectedLLM);
          setSelectedLLM(parsed.selectedLLM);
        }
        
        if (parsed.apiKey) {
          console.log('Setting apiKey:', parsed.apiKey);
          setApiKey(parsed.apiKey);
        }
        
        if (parsed.jobDescription) {
          console.log('Setting jobDescription:', parsed.jobDescription);
          setJobDescription(parsed.jobDescription);
        }
        
        if (parsed.customInstructions) {
          console.log('Setting customInstructions:', parsed.customInstructions);
          setCustomInstructions(parsed.customInstructions);
        }
        
        if (parsed.generatedLetter) {
          console.log('Setting generatedLetter:', parsed.generatedLetter);
          setGeneratedLetter(parsed.generatedLetter);
        }
        
        if (parsed.hasCompletedSetup !== undefined) {
          console.log('Setting hasCompletedSetup:', parsed.hasCompletedSetup);
          setHasCompletedSetup(parsed.hasCompletedSetup);
        }
        
        // Determine which step to go to
        if (parsed.hasCompletedSetup && parsed.apiKey && parsed.userData && parsed.organizedData) {
          console.log('Going to step 4 (Quick Start)');
          setCurrentStep(4);
        } else if (parsed.generatedLetter) {
          console.log('Going to step 6 (Edit & Download)');
          setCurrentStep(6);
        } else if (parsed.jobDescription) {
          console.log('Going to step 4 (Job Details)');
          setCurrentStep(4);
        } else if (parsed.organizedData) {
          console.log('Going to step 3 (Organize)');
          setCurrentStep(3);
        } else if (parsed.userData) {
          console.log('Going to step 2 (Input Data)');
          setCurrentStep(2);
        } else if (parsed.apiKey) {
          console.log('Going to step 2 (Input Data)');
          setCurrentStep(2);
        } else {
          console.log('No specific step determined, staying at step 1');
        }
      } else {
        console.log('No saved data found in localStorage');
      }
    } catch (error) {
      console.error('Error loading saved data:', error);
      console.error('Error details:', error.message);
      localStorage.removeItem('philosophicalCoverLetterData');
    }

    setCurrentQuote(philosophicalQuotes[Math.floor(Math.random() * philosophicalQuotes.length)]);
  }, []);

  useEffect(() => {
    // Only save if we have some data to save (avoid saving empty state on initial load)
    if (userData || organizedData || apiKey || jobDescription || customInstructions || generatedLetter) {
      try {
        const dataToSave = {
          userData,
          organizedData,
          selectedLLM,
          apiKey,
          jobDescription,
          customInstructions,
          generatedLetter,
          hasCompletedSetup,
          lastUpdated: new Date().toISOString()
        };
        
        // Debug logging
        console.log('Auto-saving to localStorage:', {
          userData: !!userData,
          organizedData: !!organizedData,
          selectedLLM,
          apiKey: !!apiKey,
          hasCompletedSetup
        });
        
        localStorage.setItem('philosophicalCoverLetterData', JSON.stringify(dataToSave));
      } catch (error) {
        console.error('Error auto-saving data to localStorage:', error);
      }
    }
  }, [userData, organizedData, selectedLLM, apiKey, jobDescription, customInstructions, generatedLetter, hasCompletedSetup]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote(philosophicalQuotes[Math.floor(Math.random() * philosophicalQuotes.length)]);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Debug useEffect to track state changes
  useEffect(() => {
    console.log('State updated:', {
      currentStep,
      userData: !!userData,
      organizedData: !!organizedData,
      selectedLLM,
      apiKey: !!apiKey,
      hasCompletedSetup
    });
  }, [currentStep, userData, organizedData, selectedLLM, apiKey, hasCompletedSetup]);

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
    setHasCompletedSetup(false);
    setCurrentStep(1);
    localStorage.removeItem('philosophicalCoverLetterData');
  };

  const markSetupCompleted = () => {
    setHasCompletedSetup(true);
  };

  const changeApiKey = () => {
    setCurrentStep(1);
  };

  const manualSaveData = () => {
    try {
      const dataToSave = {
        userData,
        organizedData,
        selectedLLM,
        apiKey,
        jobDescription,
        customInstructions,
        generatedLetter,
        hasCompletedSetup,
        lastUpdated: new Date().toISOString()
      };
      
      console.log('Manually saving data:', dataToSave);
      localStorage.setItem('philosophicalCoverLetterData', JSON.stringify(dataToSave));
      console.log('Data manually saved to localStorage');
      
      // Verify the save worked
      const verifyData = localStorage.getItem('philosophicalCoverLetterData');
      if (verifyData) {
        const parsed = JSON.parse(verifyData);
        console.log('Verification - data saved correctly:', {
          userData: !!parsed.userData,
          organizedData: !!parsed.organizedData,
          apiKey: !!parsed.apiKey
        });
        alert('Data saved successfully!');
      } else {
        alert('Error: Data was not saved properly');
      }
    } catch (error) {
      console.error('Error manually saving data:', error);
      alert('Error saving data. Please try again.');
    }
  };

  const debugLocalStorage = () => {
    try {
      const savedData = localStorage.getItem('philosophicalCoverLetterData');
      if (savedData) {
        const parsed = JSON.parse(savedData);
        console.log('Current localStorage data:', parsed);
        alert(`localStorage contains:\n- API Key: ${parsed.apiKey ? 'Yes' : 'No'}\n- User Data: ${parsed.userData ? 'Yes' : 'No'}\n- Organized Data: ${parsed.organizedData ? 'Yes' : 'No'}\n- Setup Complete: ${parsed.hasCompletedSetup ? 'Yes' : 'No'}\n\nCheck console for full data.`);
      } else {
        alert('No data found in localStorage');
      }
    } catch (error) {
      console.error('Error reading localStorage:', error);
      alert('Error reading localStorage data');
    }
  };

  const forceReloadData = () => {
    try {
      const savedData = localStorage.getItem('philosophicalCoverLetterData');
      if (savedData) {
        const parsed = JSON.parse(savedData);
        console.log('Force reloading data:', parsed);
        
        // Force set all state values
        setUserData(parsed.userData || null);
        setOrganizedData(parsed.organizedData || null);
        setSelectedLLM(parsed.selectedLLM || 'gemini');
        setApiKey(parsed.apiKey || '');
        setJobDescription(parsed.jobDescription || '');
        setCustomInstructions(parsed.customInstructions || '');
        setGeneratedLetter(parsed.generatedLetter || '');
        setHasCompletedSetup(parsed.hasCompletedSetup || false);
        
        alert('Data force reloaded from localStorage!');
      } else {
        alert('No data found in localStorage to reload');
      }
    } catch (error) {
      console.error('Error force reloading data:', error);
      alert('Error reloading data');
    }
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
                onNext={() => {
                  markSetupCompleted();
                  setCurrentStep(4);
                }}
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
              isQuickStart={hasCompletedSetup}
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
          
          {/* Data Status Indicator */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '1rem',
            fontSize: '0.8rem',
            color: 'var(--color-gray-400)',
            flexWrap: 'wrap'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span style={{ color: apiKey ? '#51cf66' : '#ff6b6b' }}>●</span>
              API Key {apiKey ? 'Saved' : 'Missing'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span style={{ color: userData ? '#51cf66' : '#ff6b6b' }}>●</span>
              Personal Data {userData ? 'Saved' : 'Missing'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span style={{ color: organizedData ? '#51cf66' : '#ff6b6b' }}>●</span>
              Organized Data {organizedData ? 'Saved' : 'Missing'}
            </span>
          </div>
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
            gap: '1rem',
            marginTop: '1rem',
            flexWrap: 'wrap'
          }}>
            {hasCompletedSetup && (
              <button
                onClick={() => setCurrentStep(4)}
                className="btn"
                style={{ 
                  fontSize: '0.8rem', 
                  padding: '0.5rem 1rem',
                  background: 'var(--color-primary)',
                  color: 'var(--color-white)'
                }}
              >
                <span>⚡</span>
                Quick Start (Job Only)
              </button>
            )}
            {apiKey && (
              <button
                onClick={changeApiKey}
                className="btn btn-secondary"
                style={{ 
                  fontSize: '0.8rem', 
                  padding: '0.5rem 1rem',
                  opacity: 0.8
                }}
              >
                <span>🔑</span>
                Change API Key
              </button>
            )}
            <button
              onClick={manualSaveData}
              className="btn btn-secondary"
              style={{ 
                fontSize: '0.8rem', 
                padding: '0.5rem 1rem',
                opacity: 0.8
              }}
            >
              <span>💾</span>
              Save Data
            </button>
            <button
              onClick={debugLocalStorage}
              className="btn btn-secondary"
              style={{ 
                fontSize: '0.8rem', 
                padding: '0.5rem 1rem',
                opacity: 0.8
              }}
            >
              <span>🔍</span>
              Debug localStorage
            </button>
            <button
              onClick={forceReloadData}
              className="btn btn-secondary"
              style={{ 
                fontSize: '0.8rem', 
                padding: '0.5rem 1rem',
                opacity: 0.8
              }}
            >
              <span>🔄</span>
              Force Reload Data
            </button>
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
