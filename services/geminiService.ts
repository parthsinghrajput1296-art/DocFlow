
import { GoogleGenAI } from "@google/genai";
import { Patient, Visit } from "../types";

// Fix: Always use named parameter for apiKey and use process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getClinicalSummary = async (patient: Patient) => {
  const visitHistory = patient.visits.map(v => 
    `Date: ${v.date}, Complaint: ${v.complaint}, Diagnosis: ${v.diagnosis}, Notes: ${v.notes}`
  ).join("\n");

  const prompt = `
    Analyze the following patient history and provide a concise clinical summary for a busy doctor.
    Focus on:
    1. Primary ongoing condition.
    2. Key recent changes.
    3. Suggested focus for today's visit.

    Patient: ${patient.name} (${patient.age}y, ${patient.gender})
    History:
    ${visitHistory}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    // Fix: Access .text property directly
    return response.text;
  } catch (error) {
    console.error("Gemini clinical summary failed", error);
    return "Unable to generate summary at this time.";
  }
};
