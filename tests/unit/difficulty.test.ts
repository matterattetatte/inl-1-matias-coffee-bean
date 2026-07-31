import { describe, it, expect, afterEach } from 'vitest';
import { getDifficulty } from '../../src/config/difficulty.js';

const savedEnv = { ...process.env };

afterEach(() => {
  process.env = { ...savedEnv };
  delete process.env.NODE_ENV;
  delete process.env.DIFFICULTY;
});

describe('Difficulty Config', () => {
  it('should return 1 when NODE_ENV is test', () => {
    process.env.NODE_ENV = 'test';
    expect(getDifficulty()).toBe(1);
  });

  it('should return DIFFICULTY from env in production', () => {
    process.env.NODE_ENV = 'production';
    process.env.DIFFICULTY = '3';
    expect(getDifficulty()).toBe(3);
  });

  it('should default to 2 when DIFFICULTY is unset', () => {
    process.env.NODE_ENV = 'production';
    expect(getDifficulty()).toBe(2);
  });
});
