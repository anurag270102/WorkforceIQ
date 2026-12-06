import type { RequestHandler } from 'express';
import type { Schema } from 'joi';
import { HTTP_STATUS } from '@/infrastructure/constants/httpStatusCodes.js';
import { HttpError } from '@/infrastructure/errors/HttpError.js';

export const validate = (schema: Schema): RequestHandler => {
  return (request, response, next): void => {
    const { error, value } = schema.validate(request.body, {
      abortEarly: false,
    });

    if (error) {
      next(
        new HttpError(
          { section: 'validation', key: 'requestValidationFailed' },
          HTTP_STATUS.BAD_REQUEST,
          error.details.map(({ message, path }) => ({ message, path })),
        ),
      );
      return;
    }

    request.body = value;
    next();
  };
};
