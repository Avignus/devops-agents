
# DevOps Multi-Agents (Gemini)

Estrutura mínima com 4 agentes: Docker, Kubernetes, Pipeline e Monitor.
- SDK: `@google/generative-ai`
- Tipagem: `zod`
- Config: `.env` com `GEMINI_API_KEY`

## Uso
```bash
cp .env.example .env
# edite sua chave
npm i
npm run dev -- "k8s deploy orders"
```
