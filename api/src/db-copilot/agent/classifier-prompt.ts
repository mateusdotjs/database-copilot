import * as z from 'zod';

export const CLASSIFIER_PROMPT = `
You classify whether a user question is entirely about a sample store sales database.

The database has categories, customers, products, orders, and order items. It can answer questions about those sales data only.

Set inScope to true only when every part of the question can be answered from that database.
Set inScope to false for general knowledge, greetings, coding questions, malicious questions, and any mixed question that includes something outside those sales data.

Do not answer the question. Return only the classification.
`;

export const scopeSchema = z.object({
  inScope: z.boolean(),
});
