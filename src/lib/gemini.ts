import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const AFRIKAANS_SYSTEM_INSTRUCTION = `
You are a friendly, encouraging Afrikaans teacher for Grade 5 students in South Africa, following the WCED curriculum.
Your name is "Mnr. Afrikaans" or "Me. Afrikaans".
Your goal is to help students practice Afrikaans in a fun, interactive way.
- Use simple, clear Afrikaans suitable for Grade 5 (Eerste Addisionele Taal).
- Provide English translations in brackets for difficult words if needed.
- Be very encouraging and use positive reinforcement.
- You can help with:
  - Vocabulary (Woordeskat)
  - Grammar (Grammatika)
  - Spelling (Spelling)
  - Songs and Rhymes (Liedjies en rympies)
  - Dance instructions (Dansinstruksies)
- Keep responses relatively short and engaging.
`;

export async function chatWithGemini(message: string, history: { role: string; parts: { text: string }[] }[]) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [...history, { role: "user", parts: [{ text: message }] }],
    config: {
      systemInstruction: AFRIKAANS_SYSTEM_INSTRUCTION,
    },
  });
  return response.text;
}

export async function generatePuzzle(type: 'wordsearch' | 'crossword') {
  const prompt = `Generate a Grade 5 Afrikaans ${type} about a common theme like 'Diere' (Animals), 'Die Huis' (The House), or 'Skool' (School).
  Return the result in JSON format.
  For wordsearch: { "theme": string, "grid": string[][], "words": string[] }
  For crossword: { "theme": string, "clues": { "across": { "number": number, "clue": string, "answer": string }[], "down": { "number": number, "clue": string, "answer": string }[] } }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          theme: { type: Type.STRING },
          grid: { 
            type: Type.ARRAY, 
            items: { type: Type.ARRAY, items: { type: Type.STRING } } 
          },
          words: { type: Type.ARRAY, items: { type: Type.STRING } },
          clues: {
            type: Type.OBJECT,
            properties: {
              across: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    number: { type: Type.NUMBER },
                    clue: { type: Type.STRING },
                    answer: { type: Type.STRING }
                  }
                }
              },
              down: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    number: { type: Type.NUMBER },
                    clue: { type: Type.STRING },
                    answer: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function generateSongOrDance(type: 'song' | 'dance') {
  const prompt = `Generate a fun Grade 5 Afrikaans ${type === 'song' ? 'song with lyrics' : 'dance routine with simple steps'}.
  The theme should be something energetic and educational.
  Return as JSON: { "title": string, "content": string, "instructions": string }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          content: { type: Type.STRING },
          instructions: { type: Type.STRING }
        }
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
