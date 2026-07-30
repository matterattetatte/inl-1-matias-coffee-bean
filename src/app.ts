import express, { Express, Request, Response, NextFunction } from 'express';
import blockchainRouter from './routes/blockchain.routes.js';

export function createApp(): Express {
  const app = express();

  // Middleware
  app.use(express.json());

  // API Routes
  app.use('/api', blockchainRouter); // Or mount directly at root depending on your spec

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
