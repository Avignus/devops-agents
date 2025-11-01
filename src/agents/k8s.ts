import { z } from 'zod';
import { MODEL_PRO } from '../shared/gemini';
import { generateJSON } from '../shared/json';
import { K8sOutput, K8sSpec } from '../shared/schemas';

const SYSTEM = `Você é o K8sAgent.
Produza manifests Kubernetes (ou Helm chart) com Deployment, Service, Ingress (quando houver), ConfigMap/Secret (stringData), HPA e probes de readiness/liveness.
Inclua comandos sugeridos (kubectl/helm). Retorne JSON no schema K8sOutput.`;

export async function runK8sAgent(spec: z.infer<typeof K8sSpec>) {
  return generateJSON(MODEL_PRO, SYSTEM, JSON.stringify(spec), K8sOutput);
}
