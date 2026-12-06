import type { HttpStatusCode } from '@/infrastructure/constants/httpStatusCodes.js';
import type { MessageReference } from '@/infrastructure/i18n/language.js';

export interface HttpErrorDetail {
  message: string;
  path: readonly (string | number)[];
}

export class HttpError extends Error {
  constructor(
    readonly messageKey: MessageReference,
    readonly statusCode: HttpStatusCode,
    readonly details?: readonly HttpErrorDetail[],
  ) {
    super(messageKey.key);
    this.name = 'HttpError';
  }
}
