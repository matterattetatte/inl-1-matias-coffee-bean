// import { calculateHash } from './hash.js';
import { Transaction } from '../schemas/transaction.schema.js';

export class Block {
//   public readonly hash: string;

  constructor(
    public readonly index: number,
    public readonly timestamp: string,
    public readonly transactions: Transaction[],
    public readonly previousHash: string,
    public nonce: number = 0
  ) {
    // this.hash = calculateHash(
    //   index,
    //   previousHash,
    //   timestamp,
    //   transactions,
    //   nonce
    // );
  }

//   public calculateNewHash(nonce: number): string {
//     return calculateHash(
//       this.index,
//       this.previousHash,
//       this.timestamp,
//       this.transactions,
//       nonce
//     );
//   }
}