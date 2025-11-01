export type Intent = 'docker' | 'k8s' | 'pipeline' | 'monitor';

export function routeIntent(input: string): Intent {
  if (/k8s|kubernetes|helm/i.test(input)) return 'k8s';
  if (/pipeline|ci\/?cd|deploy|workflow/i.test(input)) return 'pipeline';
  if (/monitor|grafana|prometheus|otel|observab/i.test(input)) return 'monitor';
  return 'docker';
}
