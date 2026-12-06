import type { ErrorRequestHandler, RequestHandler } from 'express';
import { HttpError } from '@/infrastructure/errors/HttpError.js';
import { HTTP_STATUS } from '@/infrastructure/constants/httpStatusCodes.js';
import {
  getMessage,
  resolveLanguage,
  type MessageReference,
} from '@/infrastructure/i18n/language.js';
import { logger } from '@/infrastructure/utils/logging/logger.js';

const getStatusCode = (error: unknown): number => {
  if (error instanceof HttpError) {
    return error.statusCode;
  }

  if (typeof error === 'object' && error !== null) {
    const status =
      'status' in error
        ? error.status
        : 'statusCode' in error
          ? error.statusCode
          : undefined;

    if (
      typeof status === 'number' &&
      Number.isInteger(status) &&
      status >= 400 &&
      status < 600
    ) {
      return status;
    }
  }

  return HTTP_STATUS.INTERNAL_SERVER_ERROR;
};

export const notFoundHandler: RequestHandler = (request, _response, next) => {
  next(
    new HttpError(
      { section: 'errors', key: 'routeNotFound' },
      HTTP_STATUS.NOT_FOUND,
    ),
  );
};

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  request,
  response,
  next,
): void => {
  if (response.headersSent) {
    next(error);
    return;
  }

  const statusCode = getStatusCode(error);
  const language = resolveLanguage(request.get('Accept-Language'));
  const messageKey: MessageReference =
    error instanceof HttpError
      ? error.messageKey
      : statusCode < 500
        ? { section: 'common', key: 'invalidRequest' }
        : { section: 'errors', key: 'internalServerError' };
  const message = getMessage(language, messageKey);

  const metadata = {
    method: request.method,
    path: request.originalUrl,
    statusCode,
    error,
  };

  if (statusCode >= 500) {
    logger.error('Request failed', metadata);
  } else {
    logger.warn('Request rejected', metadata);
  }

  const responseBody: {
    status: 'error';
    message: string;
    details?: HttpError['details'];
  } = { status: 'error', message };

  if (error instanceof HttpError && error.details) {
    responseBody.details = error.details;
  }

  response.status(statusCode).json(responseBody);
};
