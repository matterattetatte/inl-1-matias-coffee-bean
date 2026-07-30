import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors'; // 👈 Import cors
import blockchainRouter from './routes/blockchain.routes.js';
import { apiReference } from '@scalar/express-api-reference';
import fs from 'fs';
import path from 'path';

export function createApp(): Express {
  const app = express();

  // Middleware
  app.use(cors()); // 👈 Enable CORS for all routes & origins during local dev/tests
  app.use(express.json());

  // 1. Serve openapi.json route
  app.get('/openapi.json', (_req: Request, res: Response) => {
    try {
      const openApiPath = path.resolve(process.cwd(), 'openapi.json');
      const fileContents = fs.readFileSync(openApiPath, 'utf8');
      res.setHeader('Content-Type', 'application/json');
      res.send(JSON.parse(fileContents));
    } catch (error) {
      res.status(404).json({ error: 'OpenAPI specification not found. Run npm run openapi first.' });
    }
  });

  // 2. Serve Scalar API Reference UI route
  app.use(
    '/reference',
    apiReference({
      spec: {
        url: '/openapi.json',
      },
    })
  );

  // API Routes
  app.use('/api', blockchainRouter);

  // Health check
  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
  });

  // 404 handler
  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not Found' });
  });

  // Global Error Handler
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal Server Error', message: err.message });
  });

  return app;
}
