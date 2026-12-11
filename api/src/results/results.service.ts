import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { sql } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';

const DEFAULT_PAGE_SIZE = 10;

export interface ResultPage {
  columns: string[];
  rows: Record<string, unknown>[];
  pagination: {
    page: number;
    pageSize: number;
    hasNextPage: boolean;
  };
}

@Injectable()
export class ResultsService {
  private lastQuery: string | null = null;
  private lastResult: ResultPage | null = null;

  constructor(@InjectDrizzle('readonly') private readonly db: NodePgDatabase) {}

  async runQuery(query: string) {
    const result = await this.fetchPage(query, 1, DEFAULT_PAGE_SIZE);

    this.lastQuery = query;
    this.lastResult = result;

    return result;
  }

  async getPage(page: number, pageSize: number) {
    if (this.lastQuery === null) {
      throw new NotFoundException('No query has been executed yet');
    }

    return this.fetchPage(this.lastQuery, page, pageSize);
  }

  getLastResult() {
    return this.lastResult;
  }

  clear() {
    this.lastQuery = null;
    this.lastResult = null;
  }

  private async fetchPage(
    query: string,
    page: number,
    pageSize: number,
  ): Promise<ResultPage> {
    const inner = query.trim().replace(/;+\s*$/, '');
    const offset = (page - 1) * pageSize;

    try {
      const result = await this.db.execute<Record<string, unknown>>(
        sql`SELECT * FROM (${sql.raw(inner)}) AS result LIMIT ${pageSize + 1} OFFSET ${offset}`,
      );

      return {
        columns: result.fields.map((field) => field.name),
        rows: result.rows.slice(0, pageSize),
        pagination: {
          page,
          pageSize,
          hasNextPage: result.rows.length > pageSize,
        },
      };
    } catch (error) {
      const cause =
        error instanceof Error && error.cause instanceof Error
          ? error.cause.message
          : undefined;

      throw new Error(cause ?? 'Query failed');
    }
  }
}
