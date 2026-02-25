
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  image?: string;
}

export const getCropInsights = async (
  history: ChatMessage[], 
  language: 'en' | 'hi' = 'hi', 
  currentImageBase64?: string
) => {
  try {
    const langContext = language === 'hi' 
      ? "Please respond strictly in Hindi (Devanagari script)." 
      : "Please respond strictly in English.";

    const systemInstruction = `As an AI Agronomist for KisanDrone, provide expert advice to farmers.
      ${langContext}
      Your goal is to diagnose crop issues and recommend drone-based solutions (pesticide/fertilizer spraying, mapping).
      Keep responses brief, actionable, and empathetic to rural farmers. 
      If a user asks something unrelated to farming or drones, gently bring them back to topic.`;

    // Convert our ChatMessage format to Gemini's expected format
    const contents = history.map(msg => ({
      role: msg.role,
      parts: [
        ...(msg.image ? [{ inlineData: { mimeType: 'image/jpeg', data: msg.image.split(',')[1] || msg.image } }] : []),
        { text: msg.text }
      ]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return language === 'hi' 
      ? "अभी जानकारी प्राप्त करने में असमर्थ। कृपया बाद में पुनः प्रयास करें।" 
      : "Unable to fetch insights at this moment. Please try again later.";
  }
};

export const generateJobReport = async (bookingData: any, language: 'en' | 'hi' = 'hi') => {
  try {
    const langContext = language === 'hi' ? "in Hindi" : "in English";
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a professional work completion report ${langContext} for a drone spraying job. 
      Farmer: ${bookingData.farmerName}, Service: ${bookingData.serviceType}, Area: ${bookingData.areaAcre} acres. 
      Include a success summary and advice for the next 48 hours.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Report Error:", error);
    return language === 'hi'
      ? "कार्य सफलतापूर्वक पूरा हुआ। अगले 24 घंटों तक सिंचाई से बचें।"
      : "Job completed successfully. Avoid irrigation for next 24 hours.";
  }
};
