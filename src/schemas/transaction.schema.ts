// src/schemas/transaction.schema.ts
import { z } from 'zod';
import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi';

extendZodWithOpenApi(z);

export const TransactionSchema = z.object({
  sender: z.string().min(1, "Sender is required").openapi({ example: "Coffee Farm A" }),
  recipient: z.string().min(1, "Recipient is required").openapi({ example: "Roastery B" }),
  batchId: z.string().min(1, "batchId is required").openapi({ example: "BATCH-XYZ-123" }),
  weightKg: z.number().positive("weightKg must be greater than 0").openapi({ example: 250 }),
}).openapi('Transaction');

export const BlockSchema = z.object({
  index: z.number().openapi({ example: 1 }),
  timestamp: z.string().openapi({ example: "2026-06-01T12:00:00.000Z" }),
  transactions: z.array(TransactionSchema),
  previousHash: z.string().openapi({ example: "0abc123..." }),
  nonce: z.number().openapi({ example: 42 }),
  hash: z.string().openapi({ example: "0000abc123..." }),
}).openapi('Block');

export type Transaction = z.infer<typeof TransactionSchema>;
export type BlockType = z.infer<typeof BlockSchema>;
