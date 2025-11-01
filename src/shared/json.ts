
import { genai } from './gemini';
import { ZodTypeAny, ZodArray, ZodBoolean, ZodNumber, ZodObject, ZodString } from 'zod';

/** Conversão simples Zod -> schema Google (suficiente para nossos casos) */
export function schemaToGoogle(schema: ZodTypeAny): any {
  const def = (s: ZodTypeAny): any => {
    if (s instanceof ZodString) return { type: 'string' };
    if (s instanceof ZodNumber) return { type: 'number' };
    if (s instanceof ZodBoolean) return { type: 'boolean' };
    if (s instanceof ZodArray)  return { type: 'array', items: def((s as any).element) };
    if (s instanceof ZodObject) {
      const shape = (s as any).shape;
      const props: Record<string, any> = {};
      for (const k of Object.keys(shape)) props[k] = def(shape[k]);
      return { type: 'object', properties: props };
    }
    return { type: 'string' };
  };
  return def(schema);
}

export async function generateJSON<T extends ZodTypeAny>(
  modelName: string,
  systemInstruction: string,
  userPrompt: string,
  schema: T,
  temperature = 0.2
): Promise<ReturnType<T['parse']>> {
  const model = genai.getGenerativeModel({
    model: modelName,
    systemInstruction,
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: schemaToGoogle(schema),
      temperature
    }
  });
  const res = await model.generateContent(userPrompt);
  const text = res.response.text();
  return schema.parse(JSON.parse(text));
}
