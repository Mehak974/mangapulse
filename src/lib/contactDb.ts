import { pool, query } from "@/lib/serverDb";

export type ContactStatus = "unread" | "read" | "resolved";

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
  status: ContactStatus;
  ip_address: string | null;
  created_at: string;
  read_at: string | null;
}

const VALID_STATUSES = new Set<ContactStatus>(["unread", "read", "resolved"]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let contactTableEnsured = false;

/**
 * Ensures public.contact_messages exists when running against direct Postgres pool.
 * Memoized once per server instance.
 */
export async function ensureContactMessagesTable(): Promise<void> {
  if (contactTableEnsured || !pool) return;
  await query(`
    CREATE TABLE IF NOT EXISTS public.contact_messages (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'general',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'resolved')),
      ip_address TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
      read_at TIMESTAMPTZ
    );
    CREATE INDEX IF NOT EXISTS idx_contact_messages_created ON public.contact_messages (created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON public.contact_messages (status);
  `);
  contactTableEnsured = true;
}

export function isValidContactStatus(status: unknown): status is ContactStatus {
  return typeof status === "string" && VALID_STATUSES.has(status as ContactStatus);
}

export function validateContactSubmission(input: {
  name?: unknown;
  email?: unknown;
  category?: unknown;
  subject?: unknown;
  message?: unknown;
}): { ok: true; data: { name: string; email: string; category: string; subject: string; message: string } } | { ok: false; error: string } {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const category = typeof input.category === "string" && input.category.trim() ? input.category.trim().toLowerCase() : "general";
  const subject = typeof input.subject === "string" ? input.subject.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (!name || !email || !subject || !message) {
    return { ok: false, error: "Name, email, subject, and message are required." };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 150) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (name.length > 100 || category.length > 40 || subject.length > 200 || message.length > 5000) {
    return { ok: false, error: "Input exceeds maximum allowed character length." };
  }

  return { ok: true, data: { name, email, category, subject, message } };
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
