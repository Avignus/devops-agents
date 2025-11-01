
import { z } from 'zod';
import { MODEL_FAST } from '../shared/gemini';
import { generateJSON } from '../shared/json';
import { PipelineSpec, PipelineOutput } from '../shared/schemas';

const SYSTEM = `Você é o PipelineAgent.
Crie pipeline CI/CD para o provider informado (padrão GitHub Actions), com estágios solicitados (lint, test, build, sbom, scan, push, deploy).
Use cache quando possível; não vaze segredos. Retorne JSON no schema PipelineOutput.`;

export async function runPipelineAgent(spec: z.infer<typeof PipelineSpec>) {
  return generateJSON(MODEL_FAST, SYSTEM, JSON.stringify(spec), PipelineOutput);
}
