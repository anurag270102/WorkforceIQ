import type { RequestHandler } from 'express';
import { resolveLanguage } from '@/infrastructure/i18n/language.js';

export const languageMiddleware: RequestHandler = (
  request,
  response,
  next,
): void => {
  const language = resolveLanguage(request.get('Accept-Language'));

  response.setHeader('Content-Language', language);
  next();
};
