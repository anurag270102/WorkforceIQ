export type HealthStatus =
  | { success: true; status: 'ok'; database: 'connected' }
  | { success: false; status: 'error'; database: 'unavailable' };
