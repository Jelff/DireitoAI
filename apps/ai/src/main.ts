import cors from 'cors';
import express from 'express';
import { z } from 'zod';

import { createDireitoAiAgent } from './agent/direito-ai-agent.js';

const port = Number(process.env.PORT ?? 3001);
const app = express();
const agent = createDireitoAiAgent();

const analyzeSchema = z.object({
  message: z.string().min(1, 'message is required'),
});

app.use(cors());
app.use(express.json());

app.get('/health', (_request, response) => {
  response.json({
    service: 'direito-ai-service',
    status: 'ok',
    qdrantUrl: process.env.QDRANT_URL ?? 'http://localhost:6333',
    llmProvider: process.env.LLM_PROVIDER ?? 'pending',
    timestamp: new Date().toISOString(),
  });
});

app.post('/analyze', async (request, response) => {
  const parsed = analyzeSchema.safeParse(request.body);

  if (!parsed.success) {
    response.status(400).json({
      status: 'error',
      issues: parsed.error.issues,
    });
    return;
  }

  const result = await agent.invoke({
    message: parsed.data.message,
  });

  response.json(result);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Direito AI service listening on port ${port}`);
});
