import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  async check() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        status: 'UP',
        service: 'Grocery Billing API',
        database: 'CONNECTED',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        status: 'DOWN',
        service: 'Grocery Billing API',
        database: 'DISCONNECTED',
        timestamp: new Date().toISOString(),
        error: 'Database connection failed',
      };
    }
  }
}