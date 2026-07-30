// src/blockchain/mining.ts
import { Block } from './Block.js';
import { getDifficulty } from '../config/difficulty.js';

export const mineBlock = (block: Block): { nonce: number; hash: string } => {
  const difficulty = getDifficulty();
  let nonce = 0;
  let hash = block.calculateNewHash(nonce);

  while (!hash.startsWith('0'.repeat(difficulty))) {
    nonce++;
    hash = block.calculateNewHash(nonce);
  }

  return { nonce, hash };
};