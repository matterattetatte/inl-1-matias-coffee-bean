// src/middleware/validate.ts
import { Request, Response, NextFunction } from 'express';
import { TransactionSchema } from '../schemas/transaction.schema.js';

export const validateTransaction = (req: Request, res: Response, next: NextFunction): void => {
  const result = TransactionSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({
      error: 'Bad Request',
      details: result.error.errors.map((e) => e.message),
    });
    return;
  }
  next();
};