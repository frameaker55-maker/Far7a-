
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getRecommendations(userName: string, gender: string, timeOfDay: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a Moroccan fast food AI agent for "Far7a". Recommend 1 item from the menu based on: User Name: ${userName}, Gender: ${gender}, Time: ${timeOfDay}.
      Menu options: Protein Bowl, Sandwich, Mini Pizza, Orange Juice. 
      Respond in Moroccan Darija (Arabic script). Keep it very short and enticing.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });
    return response.text || "جرب الـ Protein Bowl اليوم، فيه طاقة كبيرة!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "جرب الـ Protein Bowl اليوم، فيه طاقة كبيرة!";
  }
}

export async function generateEnglishQuiz(level: string = "beginner") {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 5 fun English learning questions for a Moroccan audience (level: ${level}). 
      Mix of translation, grammar, and vocabulary. 
      Include an "ai_coach_tip" for each question in a mix of English and Moroccan Darija (e.g. "Good job! Focus on the verb, rah easy!").`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctIndex: { type: Type.NUMBER },
              explanation: { type: Type.STRING },
              coach_tip: { type: Type.STRING }
            },
            required: ["question", "options", "correctIndex", "explanation", "coach_tip"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return [
      {
        question: "How do you say 'شكرا' in English?",
        options: ["Please", "Sorry", "Thank you", "Hello"],
        correctIndex: 2,
        explanation: "Thank you is how we express gratitude!",
        coach_tip: "Eaaaasy one! Bdayti mzyan, keep going!"
      }
    ];
  }
}

export async function generateStoryText(userName: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a very short Instagram story caption for ${userName} who just enjoyed Far7a Food. Moroccan soul, proud, emotional. (Arabic script). Max 10 words.`,
    });
    return response.text;
  } catch {
    return `فرحتي مع فرحة اليوم 💛🔥 مع ${userName}`;
  }
}

export async function getDailyQuote() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Give me a daily motivational quote in Moroccan Arabic for a food app. Keep it light.",
    });
    return response.text;
  } catch {
    return "ما كاين ما حسن من الصحة وفرحة في القلب 💛";
  }
}
