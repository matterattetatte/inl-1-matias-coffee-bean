// src/api/index.ts
import { Blockchain } from '../blockchain/Blockchain.js';

// Instead of a naked singleton, we can export the class or a factory/instance container
export let blockchain = new Blockchain();

export const resetBlockchain = () => {
  blockchain = new Blockchain();
};