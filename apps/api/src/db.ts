import fs from 'node:fs';
import path from 'node:path';
import type { Domain, Locale, RankId } from '@safroquest/shared';

export type Localized<T> = Record<Locale, T>;

export interface Question {
  id: string;
  domain: Domain;
  rank: RankId;
  type: 'mcq';
  difficulty: 1 | 2 | 3 | 4 | 5;
  text: Localized<string>;
  options: Localized<string[]>;
  correct: number;
  explanation: Localized<string>;
  source: { label: string; url?: string };
  status: 'draft' | 'published' | 'archived';
  origin: 'seed' | 'human' | 'ai';
  version: number;
}

export interface Activity { id: string; t: number; type: 'welcome' | 'xp' | 'level' | 'rank' | 'daily' | 'contrib'; data: Record<string, unknown> }
export interface Notice { id: string; t: number; type: 'level_up' | 'rank_up' | 'daily' | 'contribution' | 'announcement'; data: Record<string, unknown>; read: boolean }

export interface User {
  id: string;
  username: string;
  address: string;
  walletKind: string;
  role: 'player' | 'admin';
  createdAt: string;
  locale: Locale;
  theme: 'system' | 'light' | 'dark';
  accent: 'sky' | 'mint' | 'lavender' | 'sun';
  xp: number;
  answered: number;
  correct: number;
  history: string[];
  pending?: { qid: string; order: number[] };
  streak: number;
  lastDay?: string;
  daily: { day: string; correct: number; claimed: boolean };
  activity: Activity[];
  notifications: Notice[];
  notifPrefs: { inApp: boolean; reminders: boolean; community: boolean };
  backupConfirmed: boolean;
}

export interface Contribution { id: string; userId: string; username: string; taskId: string; text: string; status: 'pending' | 'approved' | 'rejected'; t: number }
export interface Announcement { id: string; t: number; text: Localized<string> }
export interface Challenge { message: string; domain: string; expires: number }

export interface DbState {
  users: Record<string, User>;
  sessions: Record<string, { userId: string; expires: number }>;
  challenges: Record<string, Challenge>;
  questions: Question[];
  contributions: Contribution[];
  announcements: Announcement[];
  counter: number;
}

/**
 * A tiny JSON-file store, good enough for a local V1 and for tests (file = null keeps it in memory).
 * The same shape maps one-to-one to PostgreSQL tables for the production version.
 */
/** Minimal shape of a pg Pool, so tests can pass an in-memory one. */
export interface PgLike {
  query(text: string, params?: unknown[]): Promise<{ rows: { state: DbState }[]; rowCount: number | null }>;
}

/**
 * A small store: a JSON file for local use, a single Postgres row for hosting, or memory for tests.
 * The same shape maps one-to-one to proper PostgreSQL tables for the production version.
 */
export class Db {
  state: DbState;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private pending: Promise<void> = Promise.resolve();
  private constructor(private file: string | null, private pg: PgLike | null, seed: Question[], loaded?: DbState) {
    if (loaded) this.state = loaded;
    else if (file && fs.existsSync(file)) this.state = JSON.parse(fs.readFileSync(file, 'utf8')) as DbState;
    else {
      this.state = { users: {}, sessions: {}, challenges: {}, questions: seed, contributions: [], announcements: [], counter: 0 };
      this.save();
    }
  }

  /** Local file or memory (synchronous, used by tests and local development). */
  static local(file: string | null, seed: Question[]): Db {
    return new Db(file, null, seed);
  }

  /** Postgres-backed store for hosting. The whole state lives in one jsonb row, which is enough for a small pilot. */
  static async postgres(pool: PgLike, seed: Question[]): Promise<Db> {
    let rows: { state: DbState }[];
    try {
      rows = (await pool.query('select state from sq_state where id = 1')).rows;
    } catch (e) {
      // 42P01 = the table does not exist yet (first start). Any other error (bad URL, network) is a real failure.
      const code = (e as { code?: string }).code;
      if (code && code !== '42P01') throw e;
      await pool.query('create table sq_state (id int primary key, state jsonb not null, updated_at timestamptz not null default now())');
      rows = [];
    }
    return new Db(null, pool, seed, rows[0]?.state);
  }

  nextId(prefix: string): string {
    this.state.counter += 1;
    return `${prefix}-${String(this.state.counter).padStart(4, '0')}`;
  }

  save(): void {
    if (this.pg) {
      // Coalesce bursts of writes into one query every 250 ms.
      if (!this.timer) this.timer = setTimeout(() => { this.timer = null; void this.flush(); }, 250);
      return;
    }
    if (!this.file) return;
    fs.mkdirSync(path.dirname(this.file), { recursive: true });
    const tmp = `${this.file}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.state));
    fs.renameSync(tmp, this.file);
  }

  /** Writes pending changes now. Call before the process exits. */
  async flush(): Promise<void> {
    if (!this.pg) return;
    if (this.timer) { clearTimeout(this.timer); this.timer = null; }
    const pg = this.pg;
    const json = JSON.stringify(this.state);
    this.pending = this.pending.then(async () => {
      const u = await pg.query('update sq_state set state = $1::jsonb, updated_at = now() where id = 1', [json]);
      if (!u.rowCount) await pg.query('insert into sq_state (id, state) values (1, $1::jsonb)', [json]);
    });
    await this.pending;
  }
}
