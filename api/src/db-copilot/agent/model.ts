import { ChatOpenRouter } from '@langchain/openrouter';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class Agent {
  readonly database: ChatOpenRouter;
  readonly classifier: ChatOpenRouter;

  constructor(config: ConfigService) {
    const apiKey = config.getOrThrow('OPENROUTER_API_KEY');

    this.database = new ChatOpenRouter({
      model: config.getOrThrow('DATABASE_AGENT_MODEL'),
      apiKey,
    });
    this.classifier = new ChatOpenRouter({
      model: config.getOrThrow('CLASSIFIER_AGENT_MODEL'),
      apiKey,
      temperature: 0,
    });
  }
}
