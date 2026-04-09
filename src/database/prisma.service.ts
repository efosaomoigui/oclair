import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private pool: Pool;
  private adapter: PrismaPg;

  constructor() {
    // 1. Create the PostgreSQL connection pool
    const pool = new Pool({ 
      connectionString: process.env.DATABASE_URL 
    });

    // 2. Create the Prisma Driver Adapter
    const adapter = new PrismaPg(pool);

    // 3. Initialize Prisma Client with the mandatory adapter for Prisma 7
    super({ adapter });

    this.pool = pool;
    this.adapter = adapter;
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
    await this.pool.end();
  }
}
