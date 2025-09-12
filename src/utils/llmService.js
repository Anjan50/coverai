import { GoogleGenerativeAI } from '@google/generative-ai';
import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';

export const callLLM = async (selectedLLM, apiKey, prompt) => {
  try {
    switch (selectedLLM) {
      case 'openai':
        return await callOpenAI(apiKey, prompt);
      case 'gemini':
        return await callGemini(apiKey, prompt);
      case 'claude':
        return await callClaude(apiKey, prompt);
      default:
        throw new Error('Unknown LLM provider');
    }
  } catch (error) {
    console.error(`Error calling ${selectedLLM}:`, error);
    throw error;
  }
};

export const callOpenAI = async (apiKey, prompt) => {
  try {
    const openai = new OpenAI({ apiKey });
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2000,
      temperature: 0.7,
    });
    return completion.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API error:', error);
    if (error.status === 401) {
      throw new Error('Invalid API key');
    } else if (error.status === 429) {
      throw new Error('Rate limit exceeded');
    } else if (error.status === 402) {
      throw new Error('Insufficient credits');
    } else {
      throw new Error(error.message || 'OpenAI API request failed');
    }
  }
};

export const callGemini = async (apiKey, prompt) => {
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Try the primary model first
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.log('Primary Gemini model failed, trying fallback...');
      
      // Fallback to gemini-1.5-pro if flash is not available
      const fallbackModel = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
      const result = await fallbackModel.generateContent(prompt);
      return result.response.text();
    }
  } catch (error) {
    console.error('Gemini API error:', error);
    if (error.status === 400) {
      throw new Error('Invalid API key or model access');
    } else if (error.status === 429) {
      throw new Error('Rate limit exceeded');
    } else if (error.message?.includes('API_KEY_INVALID')) {
      throw new Error('Invalid API key');
    } else {
      throw new Error(error.message || 'Gemini API request failed');
    }
  }
};

export const callClaude = async (apiKey, prompt) => {
  try {
    const anthropic = new Anthropic({ 
      apiKey,
      dangerouslyAllowBrowser: true // Required for browser environments
    });
    
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022', // Updated to correct model name
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }]
    });
    
    return message.content[0].text;
  } catch (error) {
    console.error('Claude API error:', error);
    if (error.status === 401) {
      throw new Error('Invalid API key');
    } else if (error.status === 429) {
      throw new Error('Rate limit exceeded');
    } else if (error.status === 402) {
      throw new Error('Insufficient credits');
    } else if (error.message?.includes('model access')) {
      throw new Error('Model access denied or unavailable. Check your API key permissions or regional restrictions.');
    } else {
      throw new Error(error.message || 'Claude API request failed');
    }
  }
};
