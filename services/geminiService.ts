
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Command, Level } from "../types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIHint = async (level: Level, currentCommands: Command[], error?: string) => {
  try {
    const prompt = `
      You are "Codey", a friendly robot mentor for kids learning to code.
      The child is playing a grid-based coding game.
      Level Title: ${level.title}
      Goal: Move from (${level.startPos.x}, ${level.startPos.y}) to (${level.goalPos.x}, ${level.goalPos.y}).
      Current Level Description: ${level.description}
      Current Commands the child wrote: ${JSON.stringify(currentCommands)}
      Last Execution Error: ${error || 'None'}

      Task: Give a very short, encouraging, and helpful hint (max 2 sentences) to help them solve the puzzle. 
      Do not give the full answer immediately. Use simple words for a 7-year-old.
    `;

    // Extracting text output from GenerateContentResponse using .text property
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text;
  } catch (err) {
    console.error("Gemini Error:", err);
    return "Keep trying! You're doing great. Try checking your steps again!";
  }
};

export const explainConcept = async (concept: string) => {
  try {
    const prompt = `Explain the coding concept "${concept}" to a 6-year-old child using a fun analogy. Keep it under 50 words. Use emojis.`;
    
    // Extracting text output from GenerateContentResponse using .text property
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text;
  } catch (err) {
    return "A loop is like doing a dance move over and over! 💃🕺";
  }
};
