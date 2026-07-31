// tests/integration/api.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { Express } from 'express';

describe('Blockchain REST API Integration Tests', () => {
  let app: Express;

  beforeEach(() => {
    app = createApp();
  });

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
      .expect(201);

    expect(response.body).toHaveProperty('message');
  });

  it('POST /api/transactions should reject a transaction missing batchId', async () => {
    const response = await request(app)
      .post('/api/transactions')
      .send({
        sender: 'Coffee Farm A',
        recipient: 'Roastery B',
        weightKg: 250,
      })
      .expect('Content-Type', /json/)
      .expect(400);

    expect(response.body).toHaveProperty('error');
  });

  it('POST /api/transactions should reject a transaction with zero weightKg', async () => {
    const response = await request(app)
      .post('/api/transactions')
      .send({
        sender: 'Coffee Farm A',
        recipient: 'Roastery B',
        batchId: 'BATCH-XYZ-123',
        weightKg: 0,
      })
      .expect('Content-Type', /json/)
      .expect(400);

    expect(response.body).toHaveProperty('error');
  });

  it('POST /api/mine should mine a new block with pending transactions and append it', async () => {
    await request(app)
      .post('/api/transactions')
      .send({
        sender: 'Farm Cooperative',
        recipient: 'Exporter Inc',
        batchId: 'BATCH-COFFEE-999',
        weightKg: 500,
      })
      .expect(201);

    const mineResponse = await request(app)
      .post('/api/mine')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(mineResponse.body).toHaveProperty('block');
    expect(mineResponse.body.block.index).toBe(1);
    expect(mineResponse.body.block.transactions.length).toBeGreaterThan(0);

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

describe('Coffee Supply Chain E2E Workflow', () => {
  let app: Express;

  beforeEach(() => {
    app = createApp();
  });

  const shipments = [
    { sender: 'Farm Alpha', recipient: 'Processor Beta', batchId: 'BATCH-001', weightKg: 100 },
    { sender: 'Processor Beta', recipient: 'Roastery Gamma', batchId: 'BATCH-001', weightKg: 95 },
  ];

  it('should execute a full cycle of tracking, mining, and auditing a coffee shipment', async () => {
    const initialChain = await request(app).get('/api/blockchain').expect(200);
    expect(initialChain.body.chain.length).toBe(1);

    for (const tx of shipments) {
      await request(app).post('/api/transactions').send(tx).expect(201);
    }

    const mineRes = await request(app).post('/api/mine').expect(200);
    expect(mineRes.body.block.index).toBe(1);
    expect(mineRes.body.block.transactions.length).toBe(shipments.length);

    const finalChain = await request(app).get('/api/blockchain').expect(200);
    expect(finalChain.body.chain.length).toBe(2);
    expect(finalChain.body.chain[1].previousHash).toBe(finalChain.body.chain[0].hash);
  });
});