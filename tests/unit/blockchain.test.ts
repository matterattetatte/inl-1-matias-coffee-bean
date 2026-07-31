// tests/unit/blockchain.test.ts

import { describe, it, expect, beforeEach } from 'vitest';
import { Blockchain } from '../../src/blockchain/Blockchain.js';
import { Block } from '../../src/blockchain/Block.js';

describe('Blockchain Class', () => {
  let blockchain: Blockchain;

  beforeEach(() => {
    blockchain = new Blockchain();
  });


  it('should create a blockchain with a genesis block', () => {
    expect(blockchain.chain.length).toBe(1);

    expect(blockchain.chain[0]).toBeInstanceOf(Block);
    expect(blockchain.chain[0].index).toBe(0);
    expect(blockchain.chain[0].previousHash).toBe("0");
  });


  it('should create genesis block with genesis transaction', () => {
    const genesisBlock = blockchain.chain[0];

    expect(genesisBlock.transactions.length).toBe(1);

    expect(genesisBlock.transactions[0]).toEqual({
      sender: "Genesis",
      recipient: "Genesis",
      batchId: "GENESIS-BATCH-001",
      weightKg: 0
    });
  });


  it('should return latest block', () => {
    const latestBlock = blockchain.getLatestBlock();

    expect(latestBlock).toBe(blockchain.chain[0]);
  });


  it('should return the last block after adding another block', () => {
    const newBlock = new Block(
      1,
      new Date().toISOString(),
      [],
      blockchain.getLatestBlock().hash
    );

    blockchain.chain.push(newBlock);

    expect(blockchain.getLatestBlock()).toBe(newBlock);
    expect(blockchain.getLatestBlock().index).toBe(1);
  });

  it('should validate a chain of mined blocks', () => {
    blockchain.addTransaction({ sender: 'A', recipient: 'B', batchId: 'C', weightKg: 10 });
    blockchain.minePendingTransactions();
    expect(blockchain.isChainValid()).toBe(true);
  });

  it('should detect tampering', () => {
    blockchain.addTransaction({ sender: 'A', recipient: 'B', batchId: 'C', weightKg: 10 });
    blockchain.minePendingTransactions();
    blockchain.chain[1].transactions[0].weightKg = 999;
    expect(blockchain.isChainValid()).toBe(false);
  });

  it('should clear pending transactions after mining', () => {
    blockchain.addTransaction({ sender: 'A', recipient: 'B', batchId: 'C', weightKg: 10 });
    blockchain.minePendingTransactions();
    expect(blockchain.pendingTransactions.length).toBe(0);
  });

});
