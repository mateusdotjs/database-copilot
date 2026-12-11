import { Module } from '@nestjs/common';
import { ResultsModule } from '../results/results.module.js';
import { ToolsService } from './tools.service.js';
import { Models } from './models.js';
import { Copilot } from './copilot.js';

@Module({
  imports: [ResultsModule],
  providers: [ToolsService, Models, Copilot],
  exports: [Copilot],
})
export class DbCopilotModule {}
