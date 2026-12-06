import express from 'express';
import cors from 'cors';
import {
  errorHandler,
  notFoundHandler,
} from '@/infrastructure/middleware/errorHandler.middleware.js';
import { config } from '@/infrastructure/config/env.js';
import { languageMiddleware } from '@/infrastructure/middleware/language.middleware.js';
import { httpLogger } from '@/infrastructure/utils/logging/logger.js';
import { routes } from '@/interface/routes/index.js';

export const app = express();

app.use(
  cors({
    origin: config.cors.origins,
    credentials: config.cors.credentials,
  }),
);
app.use(languageMiddleware);
app.use(express.json());
app.use(httpLogger);
app.use(routes);
app.use(notFoundHandler);
app.use(errorHandler);
