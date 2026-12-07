import { buildApp, loadSeed } from './app.ts';
import { config } from './config.ts';
import { Db, type PgLike } from './db.ts';

async function main() {
  let db: Db | undefined;
  if (config.databaseUrl) {
    const { default: pg } = await import('pg');
    // Hosted Postgres (Neon, Supabase, Render) requires TLS.
    const pool = new pg.Pool({ connectionString: config.databaseUrl, ssl: /localhost|127\.0\.0\.1/.test(config.databaseUrl) ? undefined : { rejectUnauthorized: false } });
    db = await Db.postgres(pool as unknown as PgLike, loadSeed(config.seedFile));
    console.log('Storage: Postgres');
  } else {
    console.log(`Storage: local file ${config.dbFile}`);
  }
  const app = buildApp({ db });
  const stop = async () => { await db?.flush(); process.exit(0); };
  process.on('SIGTERM', () => void stop());
  process.on('SIGINT', () => void stop());
  await app.listen({ port: config.port, host: '0.0.0.0' });
  console.log(`SafroQuest API on port ${config.port}  (dev admin: ${config.devAdmin ? 'first account becomes admin' : 'off'})`);
}

main().catch((e) => { console.error(e); process.exit(1); });
