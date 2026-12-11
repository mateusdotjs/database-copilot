import { Controller, Get, Query } from '@nestjs/common';
import { ResultsService } from './results.service.js';
import {
  getResultsSchema,
  type GetResultsDto,
} from './get-results.schema.js';

@Controller('results')
export class ResultsController {
  constructor(private readonly resultsService: ResultsService) {}

  @Get()
  getPage(@Query({ schema: getResultsSchema }) query: GetResultsDto) {
    return this.resultsService.getPage(query.page, query.pageSize);
  }
}
