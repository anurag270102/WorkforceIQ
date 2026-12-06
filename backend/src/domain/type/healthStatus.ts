export type HealthStatus =
  | { status: 'ok'; database: 'connected' }
  | { status: 'error'; database: 'unavailable' };
