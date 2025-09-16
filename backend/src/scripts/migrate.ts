#!/usr/bin/env tsx
import { promises as fs } from 'fs';
import path from 'path';
import db from '../config/database';
import dotenv from 'dotenv';

dotenv.config();

interface Migration {
  id: string;
  filename: string;
  executed_at: Date;
}

class MigrationRunner {
  private migrationsDir: string;
  private migrationsTable = 'schema_migrations';

  constructor() {
    this.migrationsDir = path.join(__dirname, '..', 'migrations');
  }

  // Create migrations tracking table
  private async createMigrationsTable(): Promise<void> {
    const query = `
      CREATE TABLE IF NOT EXISTS ${this.migrationsTable} (
        id VARCHAR(255) PRIMARY KEY,
        filename VARCHAR(255) NOT NULL,
        executed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `;

    await db.query(query);
  }

  // Get list of executed migrations
  private async getExecutedMigrations(): Promise<string[]> {
    try {
      const query = `SELECT id FROM ${this.migrationsTable} ORDER BY id`;
      const result = await db.query(query);
      return result.rows.map((row: any) => row.id);
    } catch (error) {
      // Table doesn't exist yet
      return [];
    }
  }

  // Get list of migration files
  private async getMigrationFiles(): Promise<string[]> {
    try {
      const files = await fs.readdir(this.migrationsDir);
      return files
        .filter(file => file.endsWith('.sql'))
        .sort();
    } catch (error) {
      console.error('Error reading migrations directory:', error);
      return [];
    }
  }

  // Execute a single migration
  private async executeMigration(filename: string): Promise<void> {
    const filePath = path.join(this.migrationsDir, filename);
    const sql = await fs.readFile(filePath, 'utf8');
    
    // Extract migration ID from filename (e.g., 001_create_users_table.sql -> 001)
    const migrationId = filename.split('_')[0];

    console.log(`Executing migration: ${filename}`);

    await db.transaction(async (client) => {
      // Execute the migration SQL
      await client.query(sql);
      
      // Record the migration as executed
      await client.query(
        `INSERT INTO ${this.migrationsTable} (id, filename) VALUES ($1, $2)`,
        [migrationId, filename]
      );
    });

    console.log(`✅ Migration ${filename} executed successfully`);
  }

  // Run all pending migrations
  async runMigrations(): Promise<void> {
    try {
      console.log('🚀 Starting database migrations...\n');

      // Create migrations tracking table
      await this.createMigrationsTable();

      // Get executed and available migrations
      const executedMigrations = await this.getExecutedMigrations();
      const migrationFiles = await this.getMigrationFiles();

      // Find pending migrations
      const pendingMigrations = migrationFiles.filter(file => {
        const migrationId = file.split('_')[0];
        return !executedMigrations.includes(migrationId);
      });

      if (pendingMigrations.length === 0) {
        console.log('✅ No pending migrations to run');
        return;
      }

      console.log(`Found ${pendingMigrations.length} pending migration(s):`);
      pendingMigrations.forEach(file => console.log(`  - ${file}`));
      console.log('');

      // Execute each pending migration
      for (const filename of pendingMigrations) {
        await this.executeMigration(filename);
      }

      console.log(`\n🎉 Successfully executed ${pendingMigrations.length} migration(s)`);

    } catch (error) {
      console.error('❌ Migration failed:', error);
      throw error;
    }
  }

  // Show migration status
  async status(): Promise<void> {
    try {
      await this.createMigrationsTable();
      
      const executedMigrations = await this.getExecutedMigrations();
      const migrationFiles = await this.getMigrationFiles();

      console.log('Migration Status:\n');

      if (migrationFiles.length === 0) {
        console.log('No migration files found');
        return;
      }

      migrationFiles.forEach(file => {
        const migrationId = file.split('_')[0];
        const status = executedMigrations.includes(migrationId) ? '✅ Executed' : '⏳ Pending';
        console.log(`${status} - ${file}`);
      });

      const pendingCount = migrationFiles.filter(file => {
        const migrationId = file.split('_')[0];
        return !executedMigrations.includes(migrationId);
      }).length;

      console.log(`\nTotal: ${migrationFiles.length} migrations, ${pendingCount} pending`);

    } catch (error) {
      console.error('❌ Error checking migration status:', error);
      throw error;
    }
  }

  // Rollback last migration (use with caution)
  async rollback(): Promise<void> {
    try {
      const query = `
        SELECT id, filename FROM ${this.migrationsTable} 
        ORDER BY executed_at DESC 
        LIMIT 1
      `;
      
      const result = await db.query(query);
      
      if (result.rows.length === 0) {
        console.log('No migrations to rollback');
        return;
      }

      const lastMigration = result.rows[0];
      console.log(`⚠️  Rolling back migration: ${lastMigration.filename}`);
      console.log('Note: This only removes the migration record. Manual cleanup may be required.');

      await db.query(`DELETE FROM ${this.migrationsTable} WHERE id = $1`, [lastMigration.id]);
      
      console.log('✅ Migration record removed');

    } catch (error) {
      console.error('❌ Rollback failed:', error);
      throw error;
    }
  }
}

// CLI interface
async function main() {
  const runner = new MigrationRunner();
  const command = process.argv[2] || 'run';

  try {
    switch (command) {
      case 'run':
        await runner.runMigrations();
        break;
      case 'status':
        await runner.status();
        break;
      case 'rollback':
        await runner.rollback();
        break;
      default:
        console.log('Usage: npm run migrate [run|status|rollback]');
        console.log('  run     - Execute pending migrations (default)');
        console.log('  status  - Show migration status');
        console.log('  rollback - Rollback last migration');
        process.exit(1);
    }

    await db.close();
    console.log('\n🔌 Database connection closed');

  } catch (error) {
    console.error('Migration script failed:', error);
    await db.close();
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}