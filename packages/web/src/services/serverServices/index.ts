// services/index.ts
/* eslint-disable @typescript-eslint/no-require-imports */
import { isDevelopment } from '@/constants';
import type * as TServices from '@/services/serverServices/api.server';


let services: typeof TServices;
if (isDevelopment) {
  services = require('@/services/serverServices/api.development');
} else {
  services = require('@/services/serverServices/api.server');
}
export default services;
