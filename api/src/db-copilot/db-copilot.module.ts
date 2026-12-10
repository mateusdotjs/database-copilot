import { Module } from '@nestjs/common';
import { ToolsService } from './tools.service.js';
import { Tools } from './mcp/tools.js';
import { Models } from './models.js';
import { Copilot } from './copilot.js';

@Module({
  providers: [ToolsService, Tools, Models, Copilot],
  exports: [Copilot],
})
export class DbCopilotModule {}
