import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createConnectionPool, RequirementsFormService } from './services/requirementsService';
import requirementsRouter, { initializeRequirementsRouter } from './routes/requirements.routes';

dotenv.config();

const app: Express = express();
const port = process.env.BACKEND_PORT || 3000;

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Initialize database connection pool
const initializeDatabase = async () => {
  try {
    const pool = createConnectionPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'website_studio',
      password: process.env.DB_PASSWORD || 'secure_password_123',
      database: process.env.DB_NAME || 'website_studio',
      port: parseInt(process.env.DB_PORT || '3306'),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    console.log('✅ Database connection pool created');

    // Initialize requirements service
    const formService = new RequirementsFormService(pool);
    const requirementsRoutes = initializeRequirementsRouter(formService);

    // Register API routes
    app.use('/api/requirements', requirementsRoutes);

    console.log('✅ Requirements form API routes registered');

    return pool;
  } catch (error) {
    console.error('❌ Failed to initialize database:', error);
    process.exit(1);
  }
};

// Error handling middleware
app.use((err: any, req: Request, res: Response) => {
  console.error('❌ Error:', err);
  res.status(500).json({
    success: false,
    error: err.message || 'Internal server error',
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  });
});

// Start server
const startServer = async () => {
  try {
    await initializeDatabase();

    app.listen(port, () => {
      console.log(`
╔════════════════════════════════════════╗
║  Website Studio - Requirements Form    ║
║  Backend API Server                    ║
╚════════════════════════════════════════╝

✅ Server running on http://localhost:${port}
📚 API Documentation: http://localhost:${port}/api/requirements

Environment:
  - Mode: ${process.env.NODE_ENV || 'development'}
  - Database: ${process.env.DB_HOST}:${process.env.DB_PORT}

📝 Available routes:
  - POST   /api/requirements/forms                  - Create form
  - GET    /api/requirements/forms                  - List user forms
  - GET    /api/requirements/forms/:id              - Get form
  - PATCH  /api/requirements/forms/:id              - Update form
  - DELETE /api/requirements/forms/:id              - Delete form
  - POST   /api/requirements/forms/:id/features     - Add feature
  - PATCH  /api/requirements/forms/:id/features/:fid - Update feature
  - DELETE /api/requirements/forms/:id/features/:fid - Delete feature

Press Ctrl+C to stop
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
