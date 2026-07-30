import { describe, it, expect } from 'vitest';
import { Block } from '../../src/blockchain/Block.js';

describe('Mining', () => {
  it('should find a valid nonce for the difficulty', () => {
    const block = new Block(
      1,
      new Date().toISOString(),
      [],
      '0'
    );

    const difficulty = 2;

    let nonce = 0;
    let hash = block.calculateNewHash(nonce);

    while (!hash.startsWith('0'.repeat(difficulty))) {
      nonce++;
      hash = block.calculateNewHash(nonce);
    }

    expect(hash.startsWith('00')).toBe(true);
    expect(nonce).toBeGreaterThan(0);
  });


  it('should generate different hashes for different nonces', () => {
    const block = new Block(
      1,
      new Date().toISOString(),
      [],
      '0'
    );

    const hash1 = block.calculateNewHash(0);
    const hash2 = block.calculateNewHash(1);

    expect(hash1).not.toBe(hash2);
  });


  it('should keep mining deterministic', () => {
    const block = new Block(
      1,
      '2026-01-01',
      [],
      '0'
    );

    const hashA = block.calculateNewHash(5);
    const hashB = block.calculateNewHash(5);

    expect(hashA).toBe(hashB);
  });
});
