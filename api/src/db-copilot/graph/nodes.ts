import { SystemMessage } from '@langchain/core/messages';
import { ChatOpenRouter } from '@langchain/openrouter';
import { StructuredTool } from '@langchain/core/tools';
import { ToolNode } from '@langchain/langgraph/prebuilt';
import { CLASSIFIER_PROMPT, scopeSchema } from '../agent/classifier-prompt.js';
import { AGENT_PROMPT } from '../agent/prompt.js';
import { stateSchema } from './state.js';

interface CreateNodesParams {
  database: ChatOpenRouter;
  classifier: ChatOpenRouter;
  getSchemaTool: StructuredTool;
  executeQueryTool: StructuredTool;
}

export function createNodes({
  database,
  classifier,
  getSchemaTool,
  executeQueryTool,
}: CreateNodesParams) {
  return {
    classify: async (state: typeof stateSchema.State) => {
      try {
        const result = await classifier
          .withStructuredOutput(scopeSchema)
          .invoke([new SystemMessage(CLASSIFIER_PROMPT), ...state.messages]);

        return { inScope: result.inScope };
      } catch {
        return { inScope: false };
      }
    },

    get_schema: async () => {
      const schema = await getSchemaTool.invoke({});

      return {
        schema: String(schema),
      };
    },

    agent: async (state: typeof stateSchema.State) => {
      const response = await database
        .bindTools([executeQueryTool])
        .invoke([
          new SystemMessage(
            `${AGENT_PROMPT}\n\nDatabase schema:\n${state.schema}`,
          ),
          ...state.messages,
        ]);

      return {
        messages: [response],
      };
    },

    execute_sql: new ToolNode([executeQueryTool]),
  };
}

export type GraphNodes = ReturnType<typeof createNodes>;
