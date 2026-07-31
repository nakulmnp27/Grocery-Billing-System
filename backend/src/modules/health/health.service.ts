import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  check() {
    return {
      status: 'UP',
      service: 'Grocery Billing API',
      timestamp: new Date().toISOString(),
    };
  }
}