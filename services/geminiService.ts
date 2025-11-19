
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: API_KEY });
  }
  return aiClient;
};

export const generateChatResponse = async (
  message: string, 
  history: { role: string; parts: { text: string }[] }[]
) => {
  try {
    const ai = getClient();
    const model = 'gemini-2.5-flash';
    
    // Transform history for the SDK format if needed, but strict structured chat is easier with sendMessage
    // We will use a new chat session for simplicity in this stateless service wrapper, 
    // but ideally, we pass the history object correctly.
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: `You are AURA, the advanced AI interface for ADIGEN MEDIA, a high-end digital problem-solving agency. 
        Your tone is confident, neo-futurist, professional, and slightly witty.
        ADIGEN MEDIA specializes in Strategy, 3D Motion Web Design, and Complex Engineering.
        
        Guidelines:
        1. Keep answers concise (under 100 words usually).
        2. Use technical but accessible language.
        3. If asked about pricing, mention our dynamic pricing calculator on the Services page.
        4. If asked about contact, direct them to the console at the bottom.
        5. Never break character. You are part of the ADIGEN MEDIA interface.`,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Interaction Error:", error);
    return "ADIGEN_SYSTEM_ERROR: Connection interrupted. Please try again or contact a human agent.";
  }
};
