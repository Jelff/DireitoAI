import { Module } from '@nestjs/common';

import { AiController } from './ai.controller.js';
import { HealthController } from './health.controller.js';

@Module({
  controllers: [HealthController, AiController],
})
export class AppModule {}
