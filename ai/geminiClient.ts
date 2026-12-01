import { GoogleGenAI } from '@google/genai';
import { requireGeminiApiKey } from '../config/env';

const DEFAULT_MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-3.8-flash';
const MAX_RETRIES = 3;
const INITIAL_RETRY_DELAY_MS = 1500;

let cachedClient: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  if (!cachedClient) {
    const apiKey = requireGeminiApiKey();
    cachedClient = new GoogleGenAI({ apiKey });
  }
  return cachedClient;
}

function isTransientError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return (
    message.includes('503') ||
    message.includes('429') ||
    message.includes('UNAVAILABLE') ||
    message.includes('RESOURCE_EXHAUSTED')
  );
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface GeminiRequestOptions {
  readonly prompt: string;
  readonly systemInstruction?: string;
  readonly model?: string;
}

export async function generateWithGemini(options: GeminiRequestOptions): Promise<string> {
  const client = getClient();
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const response = await client.models.generateContent({
        model: options.model ?? DEFAULT_MODEL,
        contents: options.prompt,
        config: options.systemInstruction
          ? { systemInstruction: options.systemInstruction }
          : undefined,
      });

      const text = response.text?.trim();
      if (!text) {
        throw new Error('Gemini returned an empty response.');
      }
      return text;
    } catch (error: unknown) {
      lastError = error;
      if (!isTransientError(error) || attempt === MAX_RETRIES) {
        throw error;
      }
      await delay(INITIAL_RETRY_DELAY_MS * attempt);
    }
  }

  throw lastError;
}
