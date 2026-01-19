
import { GoogleGenAI } from "@google/genai";
import { AIWishParams, ChatMessage } from "../types";

export const generateLoveWish = async (params: AIWishParams): Promise<string> => {
  // Always initialize a new instance to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Write a romantic, creative, and personalized ${params.dayName} wish for my ${params.relationship} named ${params.recipient}. 
  The mood should be ${params.mood}. Keep it under 50 words. Be expressive and poetic.`;

  try {
    // Generate content using the recommended model for basic text tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.9,
        topP: 0.95,
      },
    });

    // Access the .text property directly (it's a property/getter, not a method)
    return response.text?.trim() || "Love is in the air!";
  } catch (error) {
    console.error("Error generating wish:", error);
    return "Distance makes the heart grow fonder, but my love for you is always near.";
  }
};

export const startCupidChat = (systemInstruction: string, history: ChatMessage[] = []) => {
  // Initialize instance for the chat session
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: systemInstruction,
    },
    // Pass the existing conversation history to maintain context
    history: history,
  });
};
