import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";
import { DonationRecord, Facility } from "../types";

// Initialize Gemini Client
// NOTE: In a real production app, ensure strict backend proxying for keys.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const checkAiAvailability = (): boolean => {
  return !!apiKey;
};

/**
 * AI Auditor: Analyzes system data for anomalies or summaries.
 */
export const generateAuditReport = async (
  records: DonationRecord[],
  facilities: Facility[]
): Promise<string> => {
  if (!apiKey) return "API Key missing. Unable to generate AI audit.";

  try {
    const prompt = `
      You are a strict data auditor for the National Blood Management System.
      Analyze the following anonymized recent records and facility statuses for anomalies, fraud patterns (e.g., frequent donations), or positive trends.
      
      Data:
      Facilities: ${JSON.stringify(facilities.map(f => ({ name: f.name, status: f.status })))}
      Recent Records: ${JSON.stringify(records.slice(0, 15))}
      
      Output format: Markdown. Keep it concise (under 200 words). Highlight urgent issues in bold.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Gemini Audit Error:", error);
    return "Error generating audit report. Please check system logs.";
  }
};

/**
 * Patient Support Chat
 */
export const createSupportChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: "You are a helpful support assistant for the National Blood Management System (NBMTS). You help donors understand the donation process, eligibility, and how to use the portal. Do not provide specific medical advice. Be empathetic and professional.",
    },
  });
};