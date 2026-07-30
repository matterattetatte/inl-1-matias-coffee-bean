// tests/integration/api.test.ts
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';

describe('Blockchain REST API Integration Tests', () => {
  const app = createApp();

  it('GET /api/blockchain should return the chain containing the genesis block', async () => {
    const response = await request(app)
      .get('/api/blockchain')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).toHaveProperty('chain');
    expect(Array.isArray(response.body.chain)).toBe(true);
    expect(response.body.chain.length).toBe(1);
    expect(response.body.chain[0].index).toBe(0);
    expect(response.body.chain[0].previousHash).toBe('0');
  });

  it('POST /api/transactions should validate and add a pending transaction', async () => {
    const newTransaction = {
      sender: 'Coffee Farm A',
      recipient: 'Roastery B',
      batchId: 'BATCH-XYZ-123',
      weightKg: 250,
    };

    const response = await request(app)
      .post('/api/transactions')
      .send(newTransaction)
      .expect('Content-Type', /json/)
      .expect(201); // Or 200 depending on your exact spec

    expect(response.body).toHaveProperty('message');
  });

  it('POST /api/mine should mine a new block with pending transactions and append it', async () => {
    // First, add a transaction to be mined
    await request(app)
      .post('/api/transactions')
      .send({
        sender: 'Farm Cooperative',
        recipient: 'Exporter Inc',
        batchId: 'BATCH-COFFEE-999',
        weightKg: 500,
      })
      .expect(201);

    // Trigger mining
    const mineResponse = await request(app)
      .post('/api/mine')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(mineResponse.body).toHaveProperty('block');
    expect(mineResponse.body.block.index).toBe(1);
    expect(mineResponse.body.block.transactions.length).toBeGreaterThan(0);

    // Verify the blockchain length increased
    const chainResponse = await request(app)
      .get('/api/blockchain')
      .expect(200);

    expect(chainResponse.body.chain.length).toBe(2);
  });
  it('GET /openapi.json should return the generated OpenAPI specification', async () => {
    const response = await request(app)
      .get('/openapi.json')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).toHaveProperty('openapi');
    expect(response.body).toHaveProperty('info');
    expect(response.body.info.title).toBe('CoffeeChain Ledger API');
  });

  it('GET /reference should serve the Scalar API reference UI', async () => {
    const response = await request(app)
      .get('/reference')
      .expect(200);

    expect(response.text).toContain('scalar');
  });
});