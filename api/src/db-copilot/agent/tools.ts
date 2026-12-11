import { tool } from '@langchain/core/tools';
import * as z from 'zod';
import { ToolsService } from '../tools.service.js';

export function createExecuteQueryTool(tools: ToolsService) {
  return tool(
    async ({ query }) => {
      await tools.executeQuery(query);

      return 'Query executed.';
    },
    {
      name: 'execute_query',
      description: 'Execute a readonly query on the database',
      schema: z.object({
        query: z.string(),
      }),
    },
  );
}
