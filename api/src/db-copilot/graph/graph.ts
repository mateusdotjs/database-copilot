import { END, START, StateGraph } from '@langchain/langgraph';
import { AIMessage } from '@langchain/core/messages';
import type { GraphNodes } from './nodes.js';
import { stateSchema } from './state.js';

const MAX_SQL_CALLS = 2;

export const EMPTY_ANSWER = 'Não consegui obter um resultado para responder.';

export const OUT_OF_SCOPE_ANSWER =
  'Só consigo responder perguntas sobre dados sobre as vendas.';

export function readAnswer(state: typeof stateSchema.State) {
  if (!state.inScope) {
    return { answer: OUT_OF_SCOPE_ANSWER, queries: [] };
  }

  const text = state.messages.at(-1)?.text.trim() ?? '';

  return {
    answer: text || EMPTY_ANSWER,
    queries: readQueries(state),
  };
}

function readQueries(state: typeof stateSchema.State) {
  return state.messages.flatMap((message) => {
    if (!AIMessage.isInstance(message)) {
      return [];
    }

    return (message.tool_calls ?? []).flatMap((call) => {
      const query = call.args.query;

      return call.name === 'execute_query' && typeof query === 'string'
        ? [query]
        : [];
    });
  });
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

    .addEdge('execute_sql', 'agent')
    .compile();
}
