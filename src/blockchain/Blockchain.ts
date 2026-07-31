// src/blockchain/Blockchain.ts
import { Block } from './Block.js';
import { Transaction } from '../schemas/transaction.schema.js';
import { mineBlock } from './mining.js';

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

  public isChainValid(): boolean {
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const previous = this.chain[i - 1];

      if (current.previousHash !== previous.hash) return false;
      if (current.hash !== current.calculateNewHash(current.nonce)) return false;
    }
    return true;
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

    // Delegate PoW execution to mining.ts utility
    const { nonce } = mineBlock({ index, timestamp, transactions: blockTransactions, previousHash });

    // Create the final mined block with the resolved nonce
    const minedBlock = new Block(index, timestamp, blockTransactions, previousHash, nonce);

    this.chain.push(minedBlock);
    this.pendingTransactions = [];

    return minedBlock;
  }
}