// src/blockchain/mining.ts
import { calculateHash } from './hash.js';
import { getDifficulty } from '../config/difficulty.js';
import { Transaction } from '../schemas/transaction.schema.js';

export interface BlockCandidate {
  index: number;
  timestamp: string;
  transactions: Transaction[];
  previousHash: string;
}

export const mineBlock = (candidate: BlockCandidate): { nonce: number; hash: string } => {
  const difficulty = getDifficulty();
  let nonce = 0;
  let hash = calculateHash(
    candidate.index,
    candidate.previousHash,
    candidate.timestamp,
    candidate.transactions,
    nonce
  );

  while (!hash.startsWith('0'.repeat(difficulty))) {
    nonce++;
    hash = calculateHash(
      candidate.index,
      candidate.previousHash,
      candidate.timestamp,
      candidate.transactions,
      nonce
    );
  }

  return { nonce, hash };
};
