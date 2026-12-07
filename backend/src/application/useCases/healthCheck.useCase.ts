import type { HealthStatus } from '@/domain/type/healthStatus.js';
import { dataSource } from '@/infrastructure/database/dataSource.js';
import { logger } from '@/infrastructure/utils/logging/logger.js';

export const checkHealth = async (): Promise<HealthStatus> => {
  try {
    await dataSource.query('SELECT 1');
    return { success: true, status: 'ok', database: 'connected' };
  } catch (error) {
    logger.error('Health check could not reach PostgreSQL', { error });
    return { success: false, status: 'error', database: 'unavailable' };
  }
};
