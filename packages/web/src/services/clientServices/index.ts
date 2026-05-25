// services/index.ts
/* eslint-disable @typescript-eslint/no-require-imports */
import { isDevelopment } from '@/constants';
import type * as TServices from '@/services/clientServices/api.client';

let services: typeof TServices;

if (isDevelopment) {
  services = require('@/services/clientServices/api.development');
} else {
  services = require('@/services/clientServices/api.client');
}
export default services;
