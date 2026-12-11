import { ChatOpenRouter } from '@langchain/openrouter';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class Models {
  readonly answer: ChatOpenRouter;
  readonly classifier: ChatOpenRouter;

  constructor(config: ConfigService) {
    const apiKey = config.getOrThrow('OPENROUTER_API_KEY');

    this.answer = new ChatOpenRouter({
      model: config.getOrThrow('ANSWER_MODEL'),
      apiKey,
      temperature: 0,
    });
    this.classifier = new ChatOpenRouter({
      model: config.getOrThrow('CLASSIFIER_AGENT_MODEL'),
      apiKey,
      temperature: 0,
    });
  }
}
