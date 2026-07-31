import { createHash } from 'crypto';

export const calculateHash = (
  index: number,
  previousHash: string,
  timestamp: string,
  transactions: unknown[],
  nonce: number
): string => {
  const data = index + previousHash + timestamp + JSON.stringify(transactions) + nonce;
  
  return createHash('sha256')
    .update(data)
    .digest('hex');
};