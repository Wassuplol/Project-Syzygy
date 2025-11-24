import { Pool, PoolConfig } from 'pg';
import { Logger } from '../utils/logger';

export class Database {
  private pool: Pool;
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
    
    const poolConfig: PoolConfig = {
      user: process.env.DB_USER || 'syzygy_user',
      host: process.env.DB_HOST || 'localhost',
      database: process.env.DB_NAME || 'syzygy_db',
      password: process.env.DB_PASSWORD || 'syzygy_password',
      port: parseInt(process.env.DB_PORT || '5432'),
      max: 20, // Maximum number of clients in the pool
      idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
      connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
    };

    this.pool = new Pool(poolConfig);

    // Log database connection events
    this.pool.on('connect', () => {
      this.logger.info('Connected to PostgreSQL database');
    });

    this.pool.on('error', (err) => {
      this.logger.error('Unexpected error on idle client', err);
    });
  }

  public async connect(): Promise<void> {
    try {
      // Test the connection
      const client = await this.pool.connect();
      await client.query('SELECT NOW()');
      client.release();
      this.logger.info('Database connection established successfully');
    } catch (error) {
      this.logger.error('Failed to connect to database', error as Error);
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    try {
      await this.pool.end();
      this.logger.info('Database connection closed');
    } catch (error) {
      this.logger.error('Error closing database connection', error as Error);
      throw error;
    }
  }

  public getPool(): Pool {
    return this.pool;
  }

  public async query(text: string, params?: any[]) {
    return await this.pool.query(text, params);
  }
}