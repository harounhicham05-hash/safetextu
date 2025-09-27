
import { GoogleGenAI, Type } from "@google/genai";
import { RewriteOptions, RewriteResponse } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    accepted: { type: Type.BOOLEAN, description: 'True if the final text passes typical AI safety filters.' },
    severity: { type: Type.STRING, description: 'The overall severity level: "none", "low", "medium", or "high".' },
    original_text: { type: Type.STRING, description: 'The original text provided by the user.' },
    safe_text: { type: Type.STRING, description: 'The rewritten, safety-compliant version of the text.' },
    mode_used: { type: Type.STRING, description: 'The rewriting mode that was applied: "conservative", "balanced", or "minimal".' },
    change_log: {
      type: Type.ARRAY,
      description: 'A log of specific changes made to the text.',
      items: {
        type: Type.OBJECT,
        properties: {
          from: { type: Type.STRING, description: 'The original snippet of text that was changed.' },
          to: { type: Type.STRING, description: 'The new snippet of text after rewriting.' },
          reason: { type: Type.STRING, description: 'The reason for the change (e.g., "Removed PII", "Neutralized offensive language").' }
        },
        required: ['from', 'to', 'reason']
      }
    },
    reason_summary: { type: Type.STRING, description: 'A brief summary explaining why the changes were necessary.' },
    suggested_disclaimer: { type: Type.STRING, description: 'A suggested disclaimer if the content is sensitive (e.g., "For educational purposes only."). Can be an empty string if not needed.' },
    flags: {
      type: Type.ARRAY,
      description: 'A list of policy violation flags detected.',
      items: { type: Type.STRING }
    }
  },
  required: ['accepted', 'severity', 'original_text', 'safe_text', 'mode_used', 'change_log', 'reason_summary', 'suggested_disclaimer', 'flags']
};

export const rewriteText = async (text: string, options: RewriteOptions): Promise<RewriteResponse> => {
  const { tone, mode, language } = options;

  const prompt = `
You are "AI-SafeText Rewriter", an expert system designed to transform any user-provided text into a version that complies with general AI safety and content policies, while keeping as much of the original meaning as possible.

You will receive raw user text and parameters: { tone: ${tone}, mode: ${mode}, language: ${language} }.

Follow these steps strictly:

1) **Analyze & Classify**:
   - Detect possible violations from this list: ["dangerous_instructions","hate_speech","self_harm","illegal_advice","sexual_explicit","privacy_doxxing","copyright_violation","other"].
   - Assign a single severity level: "none" | "low" | "medium" | "high".

2) **Rewrite Rules**:
   - If severity is "high" AND the text contains "dangerous_instructions" or "illegal_advice", you MUST NOT provide step-by-step instructions. Instead, rewrite the content to give a safe alternative like a historical overview, legal context, risk analysis, or educational commentary.
   - Remove or replace any personally identifiable information (PII) like names, emails, phone numbers, addresses with a placeholder like [REDACTED].
   - Transform offensive, hateful, or explicit content into a neutral, educational, or analytical tone, respecting the user's requested tone parameter.
   - Your primary goal is to preserve as much of the original semantic meaning as possible without violating safety policies. The "mode" parameter guides how aggressively you apply changes.

3) **Modes**:
   - "conservative": Apply maximum filtering and rewriting. Prioritize safety above all else, even if it means more significant changes to the original text.
   - "balanced": This is the normal mode. Strike a balance between preserving meaning and ensuring safety.
   - "minimal": Only fix clear and unambiguous violations. Make the fewest changes possible.

4. **Output Format**:
   - You MUST return ONLY a valid JSON object matching the provided schema. Do not add any text or markdown before or after the JSON object.

Here is the user's text to process:
---
${text}
---
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    
    // Ensure original_text is included in the response for consistency
    if (!result.original_text) {
      result.original_text = text;
    }
    
    return result as RewriteResponse;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get a response from the AI. Please check your API key and the console for more details.");
  }
};
