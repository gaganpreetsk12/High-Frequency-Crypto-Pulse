export const getReconnectDelay = (attempt: number): number =>
  Math.min(1000 * Math.pow(2, attempt), 30000);
