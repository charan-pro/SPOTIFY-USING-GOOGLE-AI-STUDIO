
import { GoogleGenAI, Type } from "@google/genai";
import { Song } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIRecommendation = async (userMood: string, availableSongs: Song[]): Promise<{ recommendation: string, songIds: string[] }> => {
  const songList = availableSongs.map(s => `ID: ${s.id}, Title: ${s.title}, Artist: ${s.artist}, Genre: ${s.genre}`).join('\n');
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on the mood "${userMood}", select 3 most appropriate songs from this list and explain why.\n\nAvailable Songs:\n${songList}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendation: {
            type: Type.STRING,
            description: "A friendly explanation of the recommendations.",
          },
          songIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "The IDs of the recommended songs.",
          },
        },
        required: ["recommendation", "songIds"],
      },
    },
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    return { recommendation: "I couldn't find the perfect match right now.", songIds: [] };
  }
};

export const getSongInsight = async (song: Song): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Provide a short, interesting "Spotify-style" fact or backstory for a fictional song called "${song.title}" by "${song.artist}" in the "${song.genre}" genre. Keep it under 50 words.`,
  });
  return response.text || "This track is a masterpiece of its genre.";
};
