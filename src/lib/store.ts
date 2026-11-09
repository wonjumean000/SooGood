/**
 * In-memory sandbox datastore (globalThis singleton so it survives Next.js HMR and is shared across route handlers).
 * Swap for Prisma/PostgreSQL (docs/02) without touching the route handlers: only this file talks to storage.
 * NOTE: data resets on server restart / Render free-tier spin-down - acceptable for the demo sandbox.
 */
import { Product } from './types';
import { buildSeed } from './seed';

interface Db {
  products: Product[];
  orders: { id: string; productId: string; qty: number; at: string }[];
}

const g = globalThis as unknown as { __soogood_db?: Db };

export function db(): Db {
  if (!g.__soogood_db) g.__soogood_db = { products: buildSeed(), orders: [] };
  return g.__soogood_db;
}

export function resetDb() {
  g.__soogood_db = { products: buildSeed(), orders: [] };
}
