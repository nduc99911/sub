import { GoogleGenAI } from "@google/genai";
import { SubtitleCue } from '../types';
import { parseSRT } from '../utils/srtParser';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a professional subtitle generator. 
Your task is to analyze the audio/video and generate extremely accurate subtitles in standard SRT format.
1. Return ONLY the SRT content. Do not include markdown code blocks (e.g., \`\`\`srt).
2. Ensure precise timing synchronization.
3. Do not add conversational fillers unless necessary for context.
4. If no speech is detected, return an empty string.
`;

const TRANSLATION_INSTRUCTION = `
You are a professional translator for movie subtitles.
1. Translate the subtitle text to the target language.
2. PRESERVE the exact SRT structure, IDs, and timestamps.
3. Only change the text content.
4. Return ONLY the SRT content without markdown blocks.
`;

export const transcribeVideo = async (videoFile: File, onProgress?: (msg: string) => void): Promise<SubtitleCue[]> => {
  if (onProgress) onProgress("Preparing video for upload...");

  // Convert File to Base64
  const base64Data = await fileToGenerativePart(videoFile);

  if (onProgress) onProgress("Analyzing audio with Gemini 1.5 Flash...");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: videoFile.type,
              data: base64Data
            }
          },
          {
            text: "Generate subtitles for this video in SRT format."
          }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2, // Low temperature for accuracy
      }
    });

    if (onProgress) onProgress("Parsing subtitles...");
    
    const srtText = response.text || "";
    // Clean up if the model accidentally included markdown
    const cleanSrt = srtText.replace(/```srt/g, '').replace(/```/g, '').trim();
    
    return parseSRT(cleanSrt);

  } catch (error) {
    console.error("Transcription error:", error);
    throw new Error("Failed to transcribe video. Please ensure the video is under 20MB for this demo or try a shorter clip.");
  }
};

export const translateSubtitles = async (srtContent: string, targetLanguage: string): Promise<SubtitleCue[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Translate the following SRT subtitles into ${targetLanguage}:\n\n${srtContent}`,
      config: {
        systemInstruction: TRANSLATION_INSTRUCTION,
        temperature: 0.3,
      }
    });

    const translatedSrt = response.text || "";
    const cleanSrt = translatedSrt.replace(/```srt/g, '').replace(/```/g, '').trim();
    return parseSRT(cleanSrt);

  } catch (error) {
    console.error("Translation error:", error);
    throw new Error("Failed to translate subtitles.");
  }
};

async function fileToGenerativePart(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
