// tests/unit/blockchain.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { Block } from '../../src/blockchain/Block.js';
import { Transaction } from '../../src/schemas/transaction.schema.js';

describe('Block Class', () => {
  let block: Block;
  let transactions: Transaction[];

  beforeEach(() => {
    transactions = [
      {
        sender: "FarmA",
        recipient: "RoasterB",
        batchId: "BATCH-123",
        weightKg: 150.5
      }
    ];

    block = new Block(1, new Date().toISOString(), transactions, "0");
  });

  it('should create a block with correct properties', () => {
    expect(block.index).toBe(1);
    expect(block.previousHash).toBe("0");
    expect(block.transactions).toEqual(transactions);
    expect(block.nonce).toBe(0);
    expect(block.hash).toMatch(/^[a-f0-9]{64}$/);
  });

  it('should have different hash when nonce changes', () => {
    const oldHash = block.hash;
    const newHash = block.calculateNewHash(1);
    expect(newHash).not.toBe(oldHash);
  });
});