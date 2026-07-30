// src/blockchain/Blockchain.ts
import { Block } from './Block.js';
import { Transaction } from '../schemas/transaction.schema.js';
import { getDifficulty } from '../config/difficulty.js';

export class Blockchain {
  public chain: Block[];
  public pendingTransactions: Transaction[];

  constructor() {
    this.chain = [this.createGenesisBlock()];
    this.pendingTransactions = [];
  }

  private createGenesisBlock(): Block {
    const genesisTx: Transaction = {
      sender: "Genesis",
      recipient: "Genesis",
      batchId: "GENESIS-BATCH-001",
      weightKg: 0
    };

    return new Block(0, new Date().toISOString(), [genesisTx], "0");
  }

  public getLatestBlock(): Block {
    return this.chain[this.chain.length - 1];
  }

  public addTransaction(transaction: Transaction): void {
    this.pendingTransactions.push(transaction);
  }

  public minePendingTransactions(): Block {
    const blockTransactions = [...this.pendingTransactions];
    const latestBlock = this.getLatestBlock();
    const index = latestBlock.index + 1;
    const timestamp = new Date().toISOString();
    const previousHash = latestBlock.hash;

    const block = new Block(index, timestamp, blockTransactions, previousHash);
    const difficulty = getDifficulty();

    let nonce = 0;
    let hash = block.calculateNewHash(nonce);

    while (!hash.startsWith('0'.repeat(difficulty))) {
      nonce++;
      hash = block.calculateNewHash(nonce);
    }

    // Create the final mined block with the correct nonce & hash
    const minedBlock = new Block(index, timestamp, blockTransactions, previousHash, nonce);
    
    this.chain.push(minedBlock);
    this.pendingTransactions = [];

    return minedBlock;
  }
}
