import { app } from '@/app.js';
import { config } from '@/infrastructure/config/env.js';
import { dataSource } from '@/infrastructure/database/dataSource.js';
import { logger } from '@/infrastructure/utils/logging/logger.js';

const start = async () => {
  await dataSource.initialize();

  app.listen(config.port, () => {
    logger.info('WorkforceIQ API started', { port: config.port });
  });
};

start().catch((error) => {
  logger.error('Failed to start WorkforceIQ API', { error });
  process.exit(1);
});
