import { Router } from 'express';
import { apiDocsRouter } from '@/interface/routes/apiDocs.routes.js';
import { healthRouter } from '@/interface/routes/health.routes.js';

export const routes = Router();

routes.use('/api-docs', apiDocsRouter);
routes.use(healthRouter);
