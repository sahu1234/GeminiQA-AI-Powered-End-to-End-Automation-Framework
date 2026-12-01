import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface EnvConfig {
  readonly baseUrl: string;
  readonly headless: boolean;
  readonly geminiApiKey: string | undefined;
}

export const env: EnvConfig = {
  baseUrl: process.env.BASE_URL?.trim() || 'https://automationexercise.com',
  headless: process.env.HEADLESS !== 'false',
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() || undefined,
};

export function requireGeminiApiKey(): string {
  if (!env.geminiApiKey || env.geminiApiKey === 'your_gemini_api_key_here') {
    throw new Error(
      'Missing valid GEMINI_API_KEY in .env. Add your key before running Gemini AI scripts.'
    );
  }
  return env.geminiApiKey;
}
