import { END, START, StateGraph } from '@langchain/langgraph';
import { AIMessage, ToolMessage } from '@langchain/core/messages';
import type { GraphNodes } from './nodes.js';
import { stateSchema } from './state.js';

const MAX_SQL_CALLS = 2;

export const EMPTY_ANSWER = 'Não consegui obter um resultado para responder.';

export const OUT_OF_SCOPE_ANSWER =
  'Só consigo responder perguntas sobre dados sobre as vendas.';

export function readAnswer(state: typeof stateSchema.State) {
  if (!state.inScope) {
    return { answer: OUT_OF_SCOPE_ANSWER, hasResult: false };
  }

  if (hasSuccessfulQuery(state)) {
    return { answer: '', hasResult: true };
  }

  return { answer: EMPTY_ANSWER, hasResult: false };
}

function hasSuccessfulQuery(state: typeof stateSchema.State) {
  const succeeded = new Set(
    state.messages.flatMap((message) => {
      if (
        !ToolMessage.isInstance(message) ||
        message.status !== 'success' ||
        message.name !== 'execute_query'
      ) {
        return [];
      }

      return [message.tool_call_id];
    }),
  );

  return state.messages.some(
    (message) =>
      AIMessage.isInstance(message) &&
      (message.tool_calls ?? []).some(
        (call) =>
          call.name === 'execute_query' &&
          typeof call.args.query === 'string' &&
          call.id != null &&
          succeeded.has(call.id),
      ),
  );
}

export function routeAfterClassify(state: typeof stateSchema.State) {
  return state.inScope ? 'get_schema' : END;
}

export function routeAfterAgent(state: typeof stateSchema.State) {
  const message = state.messages.at(-1);
  const wantsSql =
    AIMessage.isInstance(message) && !!message.tool_calls?.length;

  if (!wantsSql) {
    return END;
  }

  const sqlCalls = state.messages.filter(
    (entry) => AIMessage.isInstance(entry) && !!entry.tool_calls?.length,
  ).length;

  return sqlCalls <= MAX_SQL_CALLS ? 'execute_sql' : END;
}

export function routeAfterExecute(state: typeof stateSchema.State) {
  const message = state.messages.at(-1);
  const failed =
    ToolMessage.isInstance(message) && message.status === 'error';

  if (!failed) {
    return END;
  }

  const sqlCalls = state.messages.filter(
    (entry) => AIMessage.isInstance(entry) && !!entry.tool_calls?.length,
  ).length;

  return sqlCalls < MAX_SQL_CALLS ? 'agent' : END;
}

export function createGraph(nodes: GraphNodes) {
  return new StateGraph(stateSchema)
    .addNode('classify', nodes.classify)
    .addNode('get_schema', nodes.get_schema)
    .addNode('agent', nodes.agent)
    .addNode('execute_sql', nodes.execute_sql)
    .addEdge(START, 'classify')
    .addConditionalEdges('classify', routeAfterClassify, {
      get_schema: 'get_schema',
      [END]: END,
    })
    .addEdge('get_schema', 'agent')
    .addConditionalEdges('agent', routeAfterAgent, {
      execute_sql: 'execute_sql',
      [END]: END,
    })

    .addConditionalEdges('execute_sql', routeAfterExecute, {
      agent: 'agent',
      [END]: END,
    })
    .compile();
}
