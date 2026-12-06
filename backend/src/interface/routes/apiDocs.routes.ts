import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import { readFileSync } from 'node:fs';

export const apiDocsRouter = Router();

if (process.env.NODE_ENV === 'development') {
  const openApiDocument = JSON.parse(
    readFileSync(
      new URL('../../../api-docs/_openapi.json', import.meta.url),
      'utf8',
    ),
  );
  apiDocsRouter.use(swaggerUi.serve, swaggerUi.setup(openApiDocument));
}
