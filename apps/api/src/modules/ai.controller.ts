import { Body, Controller, Post } from '@nestjs/common';

type AnalyzeRequest = {
  message?: string;
};

@Controller('legal')
export class AiController {
  @Post('analyze')
  async analyze(@Body() body: AnalyzeRequest) {
    const aiServiceUrl = process.env.AI_SERVICE_URL ?? 'http://localhost:3001';
    const response = await fetch(`${aiServiceUrl}/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: body.message ?? '',
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: 'Nao foi possivel consultar o servico de IA.',
      };
    }

    return response.json();
  }
}
