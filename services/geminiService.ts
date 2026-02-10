
import { GoogleGenAI, Type } from "@google/genai";
import { ReviewResult, Language } from "../types";

export const performCodeReview = async (code: string, language: Language): Promise<ReviewResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Review the following ${language} code. Identify security vulnerabilities, bugs, and stylistic issues. Provide optimizations for performance and readability. Return a JSON object with strictly formatted fields.
    
    CODE TO REVIEW:
    \`\`\`${language}
    ${code}
    \`\`\``,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          issues: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of identified bugs, security risks, or style violations."
          },
          optimizations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Actionable suggestions to improve performance, space complexity, or readability."
          },
          optimized_code: {
            type: Type.STRING,
            description: "The complete refactored and optimized version of the original code."
          },
          quality_score: {
            type: Type.NUMBER,
            description: "A score from 0 to 10 based on code quality, where 10 is perfect."
          }
        },
        required: ["issues", "optimizations", "optimized_code", "quality_score"]
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to get response from Gemini");
  }

  return JSON.parse(response.text.trim()) as ReviewResult;
};
