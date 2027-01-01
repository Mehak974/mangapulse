import { Pool, QueryResultRow } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var __pgPool: Pool | undefined;
}

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.SUPABASE_DB_URL;

export const pool: Pool | null = connectionString
  ? (globalThis.__pgPool ??= new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 3,
      idleTimeoutMillis: 5000,
      connectionTimeoutMillis: 5000,
    }))
  : null;

export async function query<T extends QueryResultRow = any>(
  text: string,
  params?: any[]
): Promise<T[]> {
  if (!pool) {
    throw new Error("DATABASE_URL is not configured on the server.");
  }
  const result = await pool.query<T>(text, params);
  return result.rows;
}

export async function queryOne<T extends QueryResultRow = any>(
  text: string,
  params?: any[]
): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows.length > 0 ? rows[0] : null;
}

let telemetryEnsured = false;

/**
 * Ensures public.user_security_telemetry exists (idempotent once per process) so
 * login telemetry, /api/admin/users, and account deletion never fail with 42P01.
 */
export async function ensureTelemetryTable(): Promise<void> {
  if (telemetryEnsured || !pool) return;
  await query(`
    CREATE TABLE IF NOT EXISTS public.user_security_telemetry (
      user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
      signup_ip TEXT,
      last_login_ip TEXT,
      last_user_agent TEXT,
      last_login_at TIMESTAMPTZ,
      auth_provider TEXT,
      created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
    );

    ALTER TABLE public.user_security_telemetry ENABLE ROW LEVEL SECURITY;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename = 'user_security_telemetry'
          AND policyname = 'Admin only access to telemetry'
      ) THEN
        IF EXISTS (
          SELECT 1 FROM pg_proc p
          JOIN pg_namespace n ON n.oid = p.pronamespace
          WHERE n.nspname = 'public' AND p.proname = 'is_admin'
        ) THEN
          EXECUTE $policy$
            CREATE POLICY "Admin only access to telemetry"
              ON public.user_security_telemetry
              FOR ALL USING (current_setting('role', true) = 'service_role' OR public.is_admin(auth.uid()))
          $policy$;
        ELSE
          EXECUTE $policy$
            CREATE POLICY "Admin only access to telemetry"
              ON public.user_security_telemetry
              FOR ALL USING (current_setting('role', true) = 'service_role')
          $policy$;
        END IF;
      END IF;
    END $$;
  `);
  telemetryEnsured = true;
}
