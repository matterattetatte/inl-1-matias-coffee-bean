// src/config/difficulty.ts
export const getDifficulty = (): number => {
  if (process.env.NODE_ENV === 'test') {
    return 1;
  }
  return process.env.DIFFICULTY ? parseInt(process.env.DIFFICULTY, 10) : 2;
};
