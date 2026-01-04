
import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from "../types";

export const generateLogo = async (
  prompt: string,
  aspectRatio: AspectRatio
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `Professional corporate logo design: ${prompt}. Minimalist, high contrast, clean vector style, centered on solid white or solid black background, no text unless specified. High resolution, professional branding quality, aesthetically pleasing composition.`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio,
      },
    },
  });

  const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
  if (part?.inlineData) {
    return `data:image/png;base64,${part.inlineData.data}`;
  }
  
  throw new Error("No image data returned from Gemini");
};
