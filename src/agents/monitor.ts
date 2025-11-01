import { z } from 'zod';
import { MODEL_FAST } from '../shared/gemini';
import { generateJSON } from '../shared/json';
import { MonitorOutput, MonitorSpec } from '../shared/schemas';

const SYSTEM = `Você é o MonitorAgent.
Instrumente com OpenTelemetry e exporte para Prometheus (ou stack escolhida). Gere dashboards e regras de alerta.
Retorne JSON no schema MonitorOutput.`;

export async function runMonitorAgent(spec: z.infer<typeof MonitorSpec>) {
  return generateJSON(MODEL_FAST, SYSTEM, JSON.stringify(spec), MonitorOutput);
}
