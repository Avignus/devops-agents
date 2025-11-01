import { z } from 'zod';

const DocSchema = z.object({
  projectName: z.string(),
  summary: z.string(),
  context: z.string(),
  decisions: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      status: z.enum(['accepted', 'proposed', 'rejected']),
      rationale: z.string(),
    }),
  ),
  architecture: z.object({
    modules: z.array(z.object({ name: z.string(), purpose: z.string() })),
    dataFlow: z.string(), // markdown mermaid ou texto formal
    nonFunctionals: z.array(z.string()),
  }),
  apis: z.array(
    z.object({
      name: z.string(),
      method: z.string(),
      path: z.string(),
      request: z.string(),
      response: z.string(),
    }),
  ),
});
