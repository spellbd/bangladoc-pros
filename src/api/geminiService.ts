import { GoogleGenAI } from "@google/genai";

// Fix: Adhere to @google/genai coding guidelines by sourcing the API key from process.env.API_KEY.
// This also resolves the TypeScript error with `import.meta.env`.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface SpellingSuggestions {
  [misspelledWord: string]: string[];
}

export const getGeminiSpellingSuggestions = async (words: string[]): Promise<SpellingSuggestions> => {
  if (words.length === 0) {
    return {};
  }
  
  const uniqueWords = [...new Set(words)];

  const prompt = `
    You are an expert Bangla spell checker.
    Analyze the following list of Bangla words.
    Return a JSON object where the keys are the misspelled words from the list,
    and the values are arrays of up to 3 correct spelling suggestions for that word.
    If a word is spelled correctly, do not include it in the response.
    Do not include any explanation or markdown formatting. Only return the raw JSON object.

    Words to check: ${JSON.stringify(uniqueWords)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as SpellingSuggestions;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    let message = 'An error occurred with the AI spell checker.';
    if (error instanceof Error) {
        if (error.message.includes('429')) { // Crude check for rate limiting
            message = 'AI service is busy (rate limit). Please try again in a moment.';
        } else if (error.message.toLowerCase().includes('network') || error.message.toLowerCase().includes('fetch')) {
            message = 'Network error. Could not reach the AI spell checker.';
        }
    }
    // Re-throw a user-friendly error to be caught by the UI layer
    throw new Error(message);
  }
};
