import { describe, it, expect } from 'vitest';
import { Block } from '../../src/blockchain/Block.js';

describe('Mining', () => {
  it('should mine a block that satisfies the difficulty', () => {
    const block = new Block(
      1,
      new Date().toISOString(),
      [],
      '0'
    );

    const difficulty = 2;

    block.mine(difficulty);

    expect(block.hash.startsWith('0'.repeat(difficulty))).toBe(true);
  });

  it('should change the nonce during mining', () => {
    const block = new Block(
      1,
      new Date().toISOString(),
      [],
      '0'
    );

    const initialNonce = block.nonce;

    block.mine(2);

    expect(block.nonce).toBeGreaterThan(initialNonce);
  });

  it('should produce a valid hash after mining', () => {
    const block = new Block(
      1,
      new Date().toISOString(),
      [],
      '0'
    );

    block.mine(2);

    expect(block.hash).toBe(block.calculateNewHash(block.nonce));
  });
});