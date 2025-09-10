import { randomUUID } from 'crypto';

export function generateTraceId(service = 'idm-service') {
  return `${service}:${randomUUID()}`;
}
