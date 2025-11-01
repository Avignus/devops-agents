import { z } from 'zod';
import { MODEL_PRO } from '../shared/gemini';
import { generateJSON } from '../shared/json';
import { DockerOutput, DockerSpec } from '../shared/schemas';

const SYSTEM = `Você é o DockerAgent.
Gere somente os arquivos essenciais (Dockerfile, .dockerignore e, se útil, docker-compose).
Use multi-stage build, usuário não-root, cache eficiente, healthcheck quando fizer sentido.
Retorne JSON no schema DockerOutput. Não invente dados; quando faltar, escreva 'GAP:' no conteúdo.`;

export async function runDockerAgent(spec: z.infer<typeof DockerSpec>) {
  return generateJSON(MODEL_PRO, SYSTEM, JSON.stringify(spec), DockerOutput);
}
