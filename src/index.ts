import { runDockerAgent } from "./agents/docker";
import { runK8sAgent } from "./agents/k8s";
import { runMonitorAgent } from "./agents/monitor";
import { runPipelineAgent } from "./agents/pipeline";
import { routeIntent } from "./agents/router";

async function main() {
  const input = process.argv.slice(2).join(" ") || "dockerize node api 3000";
  const intent = routeIntent(input);

  if (intent === "docker") {
    const [_, runtime, serviceName, portStr] = input.split(" ");
    const out = await runDockerAgent({
      serviceName: serviceName || "minha-api-didatica",
      runtime: runtime || "node",
      port: portStr ? parseInt(portStr, 10) : 3000,
      needsSBOM: true,
    });
    console.log(JSON.stringify(out, null, 2));
  }
  if (intent === "k8s") {
    const out = await runK8sAgent({
      app: "minha-api-didatica",
      image: "ghcr.io/you/minha-api-didatica:latest",
      port: 3000,
      namespace: "prod",
      replicas: 2,
    });
    console.log(JSON.stringify(out, null, 2));
  }
  if (intent === "pipeline") {
    const out = await runPipelineAgent({
      provider: "github",
      image: "ghcr.io/you/minha-api-didatica:${sha}",
      k8sNamespace: "prod",
      stages: ["lint", "test", "build", "push", "deploy"],
      envSecrets: [{ name: "REGISTRY_TOKEN", valueHint: "GitHub PAT" }],
    });
    console.log(JSON.stringify(out, null, 2));
  }
  if (intent === "monitor") {
    const out = await runMonitorAgent({
      app: "minha-api-didatica",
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
    console.log(JSON.stringify(out, null, 2));
  }
}
main().catch((err) => {
  console.error(err);
  process.exit(1);
});
