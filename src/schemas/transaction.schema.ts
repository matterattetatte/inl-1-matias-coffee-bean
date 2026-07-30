import { z } from 'zod';

export const TransactionSchema = z.object({
  sender: z.string().min(1, "Sender is required"),
  recipient: z.string().min(1, "Recipient is required"),
  batchId: z.string().min(1, "batchId is required"),
  weightKg: z.number().positive("weightKg must be greater than 0"),
});

export type Transaction = z.infer<typeof TransactionSchema>;