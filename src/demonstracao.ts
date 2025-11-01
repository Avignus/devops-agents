// (importações aqui)
import { runDockerAgent } from "./agents/docker";
import { runK8sAgent } from "./agents/k8s";
import { runMonitorAgent } from "./agents/monitor";
import { runPipelineAgent } from "./agents/pipeline";
import fs from "fs/promises";
import path from "path";

const outputDir = path.join(process.cwd(), "infra-gerada");

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  console.log(
    "Iniciando demonstração... Os agentes chamarão a API do Gemini.\n"
  );

  try {
    // 1. Agente Docker
    console.log("Gerando Dockerfile com runDockerAgent...");
    const dockerResult = await runDockerAgent({
      serviceName: "orders-api",
      runtime: "node",
      port: 3000,
      needsSBOM: true,
    });
    // (Presumindo que o agente retorna um objeto { content: "..." })
    // (Se ele retornar só a string, use 'dockerResult' direto)
    const dockerContent = dockerResult.content || dockerResult;
    await fs.writeFile(path.join(outputDir, "Dockerfile"), dockerContent);
    console.log("✅ Dockerfile salvo em ./infra-gerada/Dockerfile\n");

    // 2. Agente K8s
    console.log("Gerando k8s-config.yaml com runK8sAgent...");
    const k8sResult = await runK8sAgent({
      app: "orders-api",
      image: "ghcr.io/seu-usuario/orders-api:latest",
      port: 3000,
      namespace: "prod",
      replicas: 2,
    });
    const k8sContent = k8sResult.content || k8sResult;
    await fs.writeFile(path.join(outputDir, "k8s-config.yaml"), k8sContent);
    console.log("✅ k8s-config.yaml salvo em ./infra-gerada/k8s-config.yaml\n");

    // 3. Agente Monitor
    console.log("Gerando prometheus-rules.yaml com runMonitorAgent...");
    const monitorResult = await runMonitorAgent({
      app: "orders-api",
      stack: "prom_grafana",
      alerts: [
        {
          name: "HighErrorRate",
          expr: 'rate(http_requests_total{status=~"5.."}[5m])>0.05',
          for: "10m",
          severity: "crit",
        },
      ],
      metrics: ["http_requests_total"],
    });
    const monitorContent = monitorResult.content || monitorResult;
    await fs.writeFile(
      path.join(outputDir, "prometheus-rules.yaml"),
      monitorContent
    );
    console.log(
      "✅ prometheus-rules.yaml salvo em ./infra-gerada/prometheus-rules.yaml\n"
    );

    // 4. Agente Pipeline
    console.log("Gerando github-workflow.yaml com runPipelineAgent...");
    const pipelineResult = await runPipelineAgent({
      provider: "github",
      image: "ghcr.io/seu-usuario/orders-api:${sha}",
      k8sNamespace: "prod",
      stages: ["lint", "test", "build", "push", "deploy"],
      envSecrets: [{ name: "REGISTRY_TOKEN", valueHint: "GitHub PAT" }],
    });
    const pipelineContent = pipelineResult.content || pipelineResult;
    await fs.writeFile(
      path.join(outputDir, "github-workflow.yaml"),
      pipelineContent
    );
    console.log(
      "✅ github-workflow.yaml salvo em ./infra-gerada/github-workflow.yaml\n"
    );

    console.log("🎉 Demonstração concluída! Verifique a pasta ./infra-gerada.");
  } catch (error) {
    console.error("Erro durante a demonstração:", error);
    process.exit(1);
  }
}

main();
