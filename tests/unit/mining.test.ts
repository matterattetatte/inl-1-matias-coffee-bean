import { describe, it, expect } from 'vitest';
import { Block } from '../../src/blockchain/Block.js';
import { mineBlock } from '../../src/blockchain/mining.js';

describe('Mining Utility', () => {
  it('should find a valid nonce and matching hash starting with the required difficulty zeros', () => {
    const block = new Block(
      1,
      new Date().toISOString(),
      [],
      '0'
    );

    const { nonce, hash } = mineBlock(block);

    expect(typeof nonce).toBe('number');
    expect(nonce).toBeGreaterThanOrEqual(0);
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
    expect(hash.startsWith('0')).toBe(true);
    expect(hash).toBe(block.calculateNewHash(nonce));
  });

  it('should produce deterministic results for mining the same block configuration', () => {
    const blockA = new Block(1, '2026-01-01T00:00:00.000Z', [], '0');
    const blockB = new Block(1, '2026-01-01T00:00:00.000Z', [], '0');

    const resultA = mineBlock(blockA);
    const resultB = mineBlock(blockB);

    expect(resultA.nonce).toBe(resultB.nonce);
    expect(resultA.hash).toBe(resultB.hash);
  });
});