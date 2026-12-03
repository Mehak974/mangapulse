import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest, recordAuditLog } from "@/lib/adminAuth";
import { pool, query, queryOne } from "@/lib/serverDb";
import {
  ContactMessageItem,
  ensureContactMessagesTable,
  isValidContactStatus,
} from "@/lib/contactDb";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { errorResponse } = await verifyAdminRequest(req, true);
  if (errorResponse) return errorResponse;

  try {
    if (!pool) {
      return NextResponse.json({ messages: [], unreadCount: 0 });
    }

    await ensureContactMessagesTable();

    const url = new URL(req.url);
    const statusFilter = (url.searchParams.get("status") || "all").toLowerCase();
    const search = (url.searchParams.get("q") || "").trim();

    const conditions: string[] = [];
    const params: any[] = [];

    if (isValidContactStatus(statusFilter)) {
      params.push(statusFilter);
      conditions.push(`status = $${params.length}`);
    }

    if (search) {
      params.push(`%${search}%`);
      const idx = params.length;
      conditions.push(
        `(name ILIKE $${idx} OR email ILIKE $${idx} OR subject ILIKE $${idx} OR message ILIKE $${idx})`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const [messages, unreadRow] = await Promise.all([
      query<ContactMessageItem>(
        `SELECT id, name, email, category, subject, message, status, ip_address, created_at, read_at
         FROM public.contact_messages
         ${whereClause}
         ORDER BY created_at DESC
         LIMIT 200;`,
        params
      ),
      queryOne<{ count: string }>(
        `SELECT COUNT(*)::text as count FROM public.contact_messages WHERE status = 'unread';`
      ),
    ]);

    return NextResponse.json({
      messages,
      unreadCount: parseInt(unreadRow?.count || "0", 10),
    });
  } catch (err: any) {
    console.error("Error fetching contact messages:", err);
    return NextResponse.json({ error: "Failed to load contact messages." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const { admin, errorResponse } = await verifyAdminRequest(req, true);
  if (errorResponse) return errorResponse;

  try {
    await ensureContactMessagesTable();
    const { id, status } = await req.json();

    if (!id || typeof id !== "string") {
      return NextResponse.json({ error: "Message id is required." }, { status: 400 });
    }
    if (!isValidContactStatus(status)) {
      return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
    }

    const updated = await queryOne<ContactMessageItem>(
      `UPDATE public.contact_messages
       SET status = $1,
           read_at = CASE WHEN $1 IN ('read', 'resolved') THEN COALESCE(read_at, NOW()) ELSE NULL END
       WHERE id = $2
       RETURNING id, name, email, category, subject, message, status, ip_address, created_at, read_at;`,
      [status, id]
    );

    if (!updated) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    await recordAuditLog(
      admin!.id,
      "CONTACT_MESSAGE_STATUS_UPDATED",
      id,
      { status },
      admin!.ipAddress
    );

    return NextResponse.json({ success: true, message: updated });
  } catch (err: any) {
    console.error("Error updating contact message:", err);
    return NextResponse.json({ error: "Failed to update message status." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const { admin, errorResponse } = await verifyAdminRequest(req, false);
  if (errorResponse) return errorResponse;

  try {
    await ensureContactMessagesTable();
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Message id is required." }, { status: 400 });
    }

    const deleted = await queryOne<{ id: string }>(
      `DELETE FROM public.contact_messages WHERE id = $1 RETURNING id;`,
      [id]
    );

    if (!deleted) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    await recordAuditLog(admin!.id, "CONTACT_MESSAGE_DELETED", id, null, admin!.ipAddress);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Error deleting contact message:", err);
    return NextResponse.json({ error: "Failed to delete message." }, { status: 500 });
  }
}
