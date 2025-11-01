import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey)
  throw new Error('GEMINI_API_KEY ausente. Copie .env.example para .env e defina sua chave.');

export const genai = new GoogleGenerativeAI(apiKey);
export const MODEL_FAST = 'gemini-1.5-flash';
export const MODEL_PRO = 'gemini-2.5-pro';
