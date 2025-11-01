
import { z } from 'zod';

export const FileSchema = z.object({ path: z.string(), content: z.string() });

export const DockerSpec = z.object({
  serviceName: z.string(),
  runtime: z.enum(['node','python','java','go','.net']),
  port: z.number(),
  env: z.record(z.string()).optional(),
  needsSBOM: z.boolean().default(true)
});
export const DockerOutput = z.object({
  files: z.array(FileSchema),
  build: z.object({
    image: z.string(),
    commands: z.array(z.string())
  })
});

export const K8sSpec = z.object({
  app: z.string(),
  image: z.string(),
  namespace: z.string().default('default'),
  replicas: z.number().default(2),
  port: z.number(),
  resources: z.object({
    requests: z.object({ cpu: z.string(), memory: z.string() }),
    limits: z.object({ cpu: z.string(), memory: z.string() })
  }).optional(),
  ingress: z.object({ host: z.string(), path: z.string().default('/') }).optional(),
  autoscaling: z.object({ min: z.number(), max: z.number(), cpu: z.number() }).optional(),
  config: z.record(z.string()).optional(),
  secrets: z.record(z.string()).optional()
});
export const K8sOutput = z.object({
  files: z.array(FileSchema),
  commands: z.array(z.string()),
  pr: z.object({ title: z.string(), body: z.string() })
});

export const PipelineSpec = z.object({
  provider: z.enum(['github','gitlab','jenkins']).default('github'),
  image: z.string(),
  k8sNamespace: z.string().default('default'),
  stages: z.array(z.enum(['lint','test','build','sbom','scan','push','deploy'])),
  envSecrets: z.array(z.object({ name: z.string(), valueHint: z.string() }))
});
export const PipelineOutput = z.object({
  files: z.array(FileSchema),
  secrets: z.array(z.object({ name: z.string(), providerKey: z.string() })),
  commands: z.array(z.string()),
  pr: z.object({ title: z.string(), body: z.string() })
});

export const MonitorSpec = z.object({
  app: z.string(),
  stack: z.enum(['prom_grafana','datadog','newrelic']).default('prom_grafana'),
  metrics: z.array(z.string()).default(['http_requests_total','http_duration_seconds']),
  alerts: z.array(z.object({ name: z.string(), expr: z.string(), for: z.string(), severity: z.enum(['warn','crit']) }))
});
export const MonitorOutput = z.object({
  files: z.array(FileSchema),
  commands: z.array(z.string()),
  pr: z.object({ title: z.string(), body: z.string() })
});
