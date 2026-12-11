import * as z from 'zod';

export const getResultsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
});

export type GetResultsDto = z.infer<typeof getResultsSchema>;
