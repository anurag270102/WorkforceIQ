import type { NextFunction, Request, Response } from 'express';
import winston from 'winston';
import { config } from '@/infrastructure/config/env.js';

export const logger = winston.createLogger({
  level: config.logLevel,
  defaultMeta: {
    service: 'workforceiq-backend',
  },
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json(),
  ),
  transports: [new winston.transports.Console()],
});

export const httpLogger = (
  request: Request,
  response: Response,
  next: NextFunction,
): void => {
  const startedAt = Date.now();

  response.on('finish', () => {
    logger.info('HTTP request completed', {
      method: request.method,
      path: request.originalUrl,
      statusCode: response.statusCode,
      durationMs: Date.now() - startedAt,
    });
  });

  next();
};
