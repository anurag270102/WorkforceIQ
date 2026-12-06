import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { entities } from '@/domain/entities/index.js';
import { config } from '@/infrastructure/config/env.js';

export const dataSource = new DataSource({
  type: 'postgres',
  host: config.database.host,
  port: config.database.port,
  database: config.database.name,
  username: config.database.username,
  password: config.database.password,
  ssl: config.database.ssl ? { rejectUnauthorized: false } : false,
  synchronize: config.database.synchronize,
  entities,
  migrations: [],
  logging:true,
});
