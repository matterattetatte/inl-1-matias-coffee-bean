// src/routes/blockchain.routes.ts
import { Router } from 'express';
import { blockchain } from '../api/index.js';
import { validateTransaction } from '../middleware/validate.js';

const router = Router();

// GET /blockchain
router.get('/blockchain', (_req, res) => {
  res.status(200).json({
    chain: blockchain.chain,
    length: blockchain.chain.length,
  });
});

// POST /transactions
router.post('/transactions', validateTransaction, (req, res) => {
  const transaction = req.body;
  blockchain.addTransaction(transaction);
  res.status(201).json({
    message: 'Transaction added successfully',
    transaction,
  });
});

// POST /mine
router.post('/mine', (_req, res) => {
  try {
    const block = blockchain.minePendingTransactions();
    res.status(200).json({
      message: 'Block mined successfully',
      block,
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Mining failed', message: error.message });
  }
});

export default router;
