// src/openapi/generate.ts
import { OpenAPIRegistry, OpenApiGeneratorV3 } from '@asteasolutions/zod-to-openapi';
import { writeFileSync } from 'fs';
import { z } from 'zod';
import { TransactionSchema, BlockSchema } from '../schemas/transaction.schema.js';

export const registry = new OpenAPIRegistry();

// Register Zod schemas for components
registry.register('Transaction', TransactionSchema);
registry.register('Block', BlockSchema);

// 1. GET /api/blockchain (Output schema)
registry.registerPath({
  method: 'get',
  path: '/api/blockchain',
  summary: 'Return complete blockchain',
  responses: {
    200: {
      description: 'Complete blockchain chain object',
      content: {
        'application/json': {
          schema: z.object({
            chain: z.array(BlockSchema),
            length: z.number(),
          }),
        },
      },
    },
  },
});

// 2. POST /api/transactions (Input & Output schemas)
registry.registerPath({
  method: 'post',
  path: '/api/transactions',
  summary: 'Validate request and add pending transaction',
  request: {
    body: {
      content: {
        'application/json': {
          schema: TransactionSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Transaction added successfully',
      content: {
        'application/json': {
          schema: z.object({
            message: z.string(),
            transaction: TransactionSchema,
          }),
        },
      },
    },
    400: {
      description: 'Validation failed (Bad Request)',
    },
  },
});

// 3. POST /api/mine (Output schema)
registry.registerPath({
  method: 'post',
  path: '/api/mine',
  summary: 'Mine block, append block, return mined block',
  responses: {
    200: {
      description: 'Mined block returned successfully',
      content: {
        'application/json': {
          schema: z.object({
            message: z.string(),
            block: BlockSchema,
          }),
        },
      },
    },
  },
});

// Generate document and write to openapi.json
const generator = new OpenApiGeneratorV3(registry.definitions);
const document = generator.generateDocument({
  openapi: '3.0.0',
  info: {
    title: 'CoffeeChain Ledger API',
    version: '1.0.0',
    description: 'Fair Trade coffee blockchain ledger API with Proof-of-Work',
  },
  servers: [{ url: 'http://localhost:3000' }],
});

writeFileSync('./openapi.json', JSON.stringify(document, null, 2));
console.log('✅ openapi.json generated successfully!');