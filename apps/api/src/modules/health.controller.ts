import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      service: 'direito-ai-backend',
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
