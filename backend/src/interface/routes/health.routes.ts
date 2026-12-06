import { Router } from 'express';
import { healthController } from '@/interface/controllers/health.controller.js';

export const healthRouter = Router();

healthRouter.get('/health', healthController);
