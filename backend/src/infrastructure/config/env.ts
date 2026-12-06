import 'dotenv/config';
import {
  getBoolean,
  getEnum,
  getOrigins,
  getPort,
  getRequiredString,
} from '../utils/env/env.js';

const port = getPort('PORT', 3000);
const corsOrigins = getOrigins('CORS_ORIGINS', 'http://localhost:5173');
const databaseHost = getRequiredString('DB_HOST');
const databaseName = getRequiredString('DB_NAME');
const databaseUsername = getRequiredString('DB_USERNAME');
const databasePassword = getRequiredString('DB_PASSWORD');
const databasePort = getPort('DB_PORT', 5432);
const databaseSsl = getBoolean('DB_SSL', false);
const databaseSynchronize = getBoolean('DB_SYNCHRONIZE', false);
const logLevel = getEnum(
  'LOG_LEVEL',
  ['error', 'warn', 'info', 'http', 'verbose', 'debug', 'silly'],
  'info',
);

export const config = {
  port,
  cors: {
    origins: corsOrigins,
    credentials: true,
  },
  database: {
    host: databaseHost,
    name: databaseName,
    username: databaseUsername,
    password: databasePassword,
    port: databasePort,
    ssl: databaseSsl,
    synchronize: databaseSynchronize,
  },
  logLevel,
};
