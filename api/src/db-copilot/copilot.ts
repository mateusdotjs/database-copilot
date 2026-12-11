import { Injectable } from '@nestjs/common';
import { HumanMessage } from '@langchain/core/messages';
import { GraphRecursionError } from '@langchain/langgraph';
import { ResultsService } from '../results/results.service.js';
import { Models } from './models.js';
import { createExecuteQueryTool } from './agent/tools.js';
import { ToolsService } from './tools.service.js';
import { createNodes } from './graph/nodes.js';
import { createGraph, EMPTY_ANSWER, readAnswer } from './graph/graph.js';

@Injectable()
export class Copilot {
  private readonly graph: ReturnType<typeof createGraph>;

  constructor(
    models: Models,
    tools: ToolsService,
    private readonly results: ResultsService,
  ) {
    this.graph = createGraph(
      createNodes({
        answer: models.answer,
        classifier: models.classifier,
        loadSchema: () => tools.getSchema(),
        executeQueryTool: createExecuteQueryTool(tools),
      }),
    );
  }

  async ask(question: string) {
    this.results.clear();

    try {
      const state = await this.graph.invoke(
        { messages: [new HumanMessage(question)] },
        { recursionLimit: 8 },
      );

      const { answer, queries } = readAnswer(state);

      return {
        answer,
        queries,
        result: queries.length > 0 ? this.results.getLastResult() : null,
      };
    } catch (error) {
      if (error instanceof GraphRecursionError) {
        return { answer: EMPTY_ANSWER, queries: [], result: null };
      }

      throw error;
    }
  }
}
