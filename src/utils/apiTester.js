// API Key Testing Utility
import { callOpenAI, callGemini, callClaude } from './llmService.js';

export const testApiKey = async (provider, apiKey) => {
  const testPrompt = "Hello, please respond with just 'API connection successful' to confirm this key works.";
  
  try {
    let response;
    
    switch (provider) {
      case 'openai':
        response = await callOpenAI(apiKey, testPrompt);
        break;
      case 'gemini':
        response = await callGemini(apiKey, testPrompt);
        break;
      case 'claude':
        response = await callClaude(apiKey, testPrompt);
        break;
      default:
        throw new Error('Unknown provider');
    }
    
    // Check if response contains success indicator
    if (response && response.toLowerCase().includes('successful')) {
      return { success: true, message: 'API key is valid and working!' };
    } else {
      return { success: true, message: 'API key is valid (response received)' };
    }
  } catch (error) {
    console.error('API test error:', error);
    
    // Provide specific error messages based on common issues
    if (error.message.includes('401') || error.message.includes('unauthorized')) {
      return { success: false, message: 'Invalid API key. Please check your key and try again.' };
    } else if (error.message.includes('429') || error.message.includes('quota')) {
      return { success: false, message: 'API quota exceeded. Please check your account credits.' };
    } else if (error.message.includes('403') || error.message.includes('forbidden')) {
      return { success: false, message: 'API access forbidden. Please check your account permissions.' };
    } else if (error.message.includes('network') || error.message.includes('fetch')) {
      return { success: false, message: 'Network error. Please check your internet connection.' };
    } else {
      return { success: false, message: `API test failed: ${error.message}` };
    }
  }
};

export const validateApiKeyFormat = (provider, apiKey) => {
  const keyValidation = {
    openai: /^sk-[a-zA-Z0-9]{32,}$/,
    gemini: /^AIza[a-zA-Z0-9_-]{35}$/,
    claude: /^sk-ant-[a-zA-Z0-9_-]{50,}$/ // Updated to allow longer keys and hyphens
  };

  if (!keyValidation[provider]) {
    return { valid: false, message: 'Unknown provider' };
  }

  if (!keyValidation[provider].test(apiKey.trim())) {
    const formatMessages = {
      openai: 'OpenAI keys should start with "sk-" followed by 32+ characters',
      gemini: 'Gemini keys should start with "AIza" followed by 35 characters',
      claude: 'Claude keys should start with "sk-ant-" followed by 50+ characters'
    };
    return { valid: false, message: formatMessages[provider] };
  }

  return { valid: true, message: 'Format looks correct' };
};
