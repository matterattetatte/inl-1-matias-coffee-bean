import { Router } from 'express';

const router = Router();

// GET /blockchain
router.get('/blockchain', (req, res) => {
  // TODO: Return complete blockchain from your Blockchain instance
  res.status(501).json({ error: 'Not implemented' });
});

// POST /transactions
router.post('/transactions', (req, res) => {
  // TODO: Validate request & add pending transaction
  res.status(501).json({ error: 'Not implemented' });
});

// POST /mine
router.post('/mine', (req, res) => {
  // TODO: Mine block, append block, return mined block
  res.status(501).json({ error: 'Not implemented' });
});

export default router;