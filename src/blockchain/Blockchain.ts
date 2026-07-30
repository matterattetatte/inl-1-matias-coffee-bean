// src/blockchain/Blockchain.ts
// import { Block } from './Block.js';
import { Transaction } from '../schemas/transaction.schema.js';

export class Blockchain {
//   public chain: Block[];
  public pendingTransactions: Transaction[];

  constructor() {
    // this.chain = [this.createGenesisBlock()];
    this.pendingTransactions = [];
  }

//   private createGenesisBlock(): Block {
//     const genesisTx: Transaction = {
//       sender: "Genesis",
//       recipient: "Genesis",
//       batchId: "GENESIS-BATCH-001",
//       weightKg: 0
//     };

//     return new Block(0, new Date().toISOString(), [genesisTx], "0");
//   }

//   public getLatestBlock(): Block {
//     return this.chain[this.chain.length - 1];
//   }
}