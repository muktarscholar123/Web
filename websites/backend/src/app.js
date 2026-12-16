import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { env, isFirebaseConfigured } from './config/env.js';
import usersRoutes from './routes/users.routes.js';
import categoriesRoutes from './routes/categories.routes.js';
import listingsRoutes from './routes/listings.routes.js';
import enquiriesRoutes from './routes/enquiries.routes.js';
import favouritesRoutes from './routes/favourites.routes.js';
import reportsRoutes from './routes/reports.routes.js';
import notificationsRoutes from './routes/notifications.routes.js';
import adminRoutes from './routes/admin.routes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.use(helmet());

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.corsOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS policy.'));
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: '100kb' }));

  const globalLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
      success: false,
      error: {
        code: 'RATE_LIMITED',
        message: 'Too many requests. Please slow down and try again shortly.',
      },
    },
  });

  const sensitiveWriteLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
      success: false,
      error: {
        code: 'RATE_LIMITED',
        message: 'Too many submissions. Please wait a few minutes before trying again.',
      },
    },
  });

  app.use('/api', globalLimiter);

  app.get('/api/health', (_req, res) => {
    res.json({
      success: true,
      data: {
        service: 'muksafal-marketplace-api',
        status: 'ok',
        firebaseConfigured: isFirebaseConfigured(),
        timestamp: new Date().toISOString(),
      },
    });
  });

  app.use('/api/users', usersRoutes);
  app.use('/api/categories', categoriesRoutes);
  app.use('/api/listings', listingsRoutes);
  app.use('/api/enquiries', sensitiveWriteLimiter, enquiriesRoutes);
  app.use('/api/favourites', favouritesRoutes);
  app.use('/api/reports', sensitiveWriteLimiter, reportsRoutes);
  app.use('/api/notifications', notificationsRoutes);
  app.use('/api/admin', adminRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
