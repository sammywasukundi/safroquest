import { newDb } from 'pg-mem';
import { describe, expect, it } from 'vitest';
import { generatePhrase, signArbitrary, walletFromPhrase } from '@safroquest/shared';
import { buildApp, loadSeed } from './app.ts';
import { Db, type PgLike } from './db.ts';

const origin = { origin: 'https://safroquest.example' };

describe('Postgres-backed store', () => {
  it('keeps accounts and progress across a restart', async () => {
    const mem = newDb();
    const { Pool } = mem.adapters.createPg();
    const pool = new Pool() as unknown as PgLike;
    const seed = loadSeed();

    // First run: sign up, answer a question, then flush like a graceful shutdown does.
    const db1 = await Db.postgres(pool, seed);
    const app1 = buildApp({ db: db1, config: { devAdmin: false } });
    const w = walletFromPhrase(generatePhrase(12));
    const { message } = (await app1.inject({ method: 'POST', url: '/api/auth/challenge', headers: origin, payload: { address: w.address } })).json() as { message: string };
    const s = signArbitrary(w.privateKey, w.address, message);
    const login = await app1.inject({ method: 'POST', url: '/api/auth/verify', headers: origin, payload: { address: w.address, message, pubKey: s.pub_key.value, signature: s.signature, username: 'persist_me' } });
    expect(login.statusCode).toBe(200);
    const token = (login.json() as { token: string }).token;
    await app1.inject({ method: 'POST', url: '/api/quests/next', headers: { authorization: `Bearer ${token}`, ...origin }, payload: {} });
    await db1.flush();

    // Second run on the same database: the account and the session are still there.
    const db2 = await Db.postgres(pool, seed);
    const app2 = buildApp({ db: db2, config: { devAdmin: false } });
    const me = await app2.inject({ method: 'GET', url: '/api/me', headers: { authorization: `Bearer ${token}`, ...origin } });
    expect(me.statusCode).toBe(200);
    expect((me.json() as { username: string }).username).toBe('persist_me');
    expect(db2.state.questions.length).toBe(seed.length);
  });

  it('starts empty with the seed questions when the database is new', async () => {
    const { Pool } = newDb().adapters.createPg();
    const db = await Db.postgres(new Pool() as unknown as PgLike, loadSeed());
    expect(Object.keys(db.state.users)).toHaveLength(0);
    expect(db.state.questions.length).toBeGreaterThan(10);
  });
});
