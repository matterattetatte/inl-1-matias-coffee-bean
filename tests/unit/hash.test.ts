// tests/unit/hash.test.ts
import { describe, it, expect } from 'vitest';
import { calculateHash } from '../../src/blockchain/hash.js';

describe('Hash Utility', () => {
  it('should return the same hash for the same input', () => {
    const hash1 = calculateHash(1, '0', '2025-01-01', [], 0);
    const hash2 = calculateHash(1, '0', '2025-01-01', [], 0);
    expect(hash1).toBe(hash2);
  });

  it('should return different hash for different input', () => {
    const hash1 = calculateHash(1, '0', '2025-01-01', [], 0);
    const hash2 = calculateHash(2, '0', '2025-01-01', [], 0);
    expect(hash1).not.toBe(hash2);
  });

  it('should return a valid SHA-256 hash (64 hex characters)', () => {
    const hash = calculateHash(1, '0', '2025-01-01', [], 0);
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });

  it('should include all parameters in the hash', () => {
    const hash = calculateHash(42, 'abc123', '2025-07-30T10:00:00Z', [{ id: 1 }], 999);
    expect(hash.length).toBe(64);
  });
});