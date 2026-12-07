import type { Request, RequestHandler, Response } from 'express';
import { HTTP_STATUS } from '@/infrastructure/constants/httpStatusCodes.js';
import { dataSource } from '@/infrastructure/database/dataSource.js';
import { logger } from '@/infrastructure/utils/logging/logger.js';

export const healthController: RequestHandler = async (
  _request: Request,
  response: Response,
): Promise<void> => {
  try {
    await dataSource.query('SELECT 1');
    response
      .status(HTTP_STATUS.OK)
      .json({ success: true, status: 'ok', database: 'connected' });
  } catch (error) {
    logger.error('Health check could not reach PostgreSQL', { error });
    response
      .status(HTTP_STATUS.SERVICE_UNAVAILABLE)
      .json({ success: false, status: 'error', database: 'unavailable' });
  }
};
