import { Pool } from "pg";

const globalForPg = globalThis as unknown as { pgPool?: Pool };

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Brak zmiennej środowiskowej DATABASE_URL (Supabase lub Neon).");
  }
  const p = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
    max: 5,
  });
  p.on("error", (err) => console.error("Błąd puli PostgreSQL:", err));
  return p;
}

/** Pula tworzona leniwie, aby build nie wymagał DATABASE_URL. */
export function getPool(): Pool {
  if (!globalForPg.pgPool) globalForPg.pgPool = createPool();
  return globalForPg.pgPool;
}

export const pool = {
  query: ((...args: unknown[]) =>
    (getPool().query as (...a: unknown[]) => unknown)(...args)) as Pool["query"],
};
