import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getClientIp } from "@/lib/adminAuth";
import { pool, queryOne } from "@/lib/serverDb";
import {
  ensureContactMessagesTable,
  escapeHtml,
  validateContactSubmission,
} from "@/lib/contactDb";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = validateContactSubmission(body);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { name, email, category, subject, message } = validation.data;
    const ipAddress = getClientIp(req);
    let savedId: string | null = null;

    // 1. Persist message so admins can inspect and manage it in /admin
    if (pool) {
      await ensureContactMessagesTable();
      const inserted = await queryOne<{ id: string }>(
        `INSERT INTO public.contact_messages (name, email, category, subject, message, status, ip_address)
         VALUES ($1, $2, $3, $4, $5, 'unread', $6)
         RETURNING id;`,
        [name, email, category, subject, message, ipAddress]
      );
      savedId = inserted?.id || null;
    } else {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
      const supabaseKey =
        process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
        "";

      if (supabaseUrl && supabaseKey) {
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { error: insertErr } = await supabase.from("contact_messages").insert({
          name,
          email,
          category,
          subject,
          message,
          status: "unread",
          ip_address: ipAddress,
        });
        if (insertErr) {
          throw new Error(insertErr.message);
        }
      }
    }

    // 2. Direct email forwarding via Resend (if configured)
    let toEmail = "contact@mangapulse.co";
    if (category.includes("dmca") || category.includes("legal") || category.includes("copyright")) {
      toEmail = "dmca@mangapulse.co";
    } else if (category.includes("support") || category.includes("tech") || category.includes("bug")) {
      toEmail = "support@mangapulse.co";
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "MangaPulse Communications <contact@mangapulse.co>",
            to: [toEmail],
            reply_to: email,
            subject: `[${category.toUpperCase()}] ${subject}`,
            text: `New contact form submission from ${name} (${email}):\n\nCategory: ${category}\nSubject: ${subject}\n\nMessage:\n${message}`,
            html: `<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h2 style="color: #0f172a; border-bottom: 2px solid #2563eb; padding-bottom: 8px;">New Inquiry via MangaPulse Contact Form</h2>
              <p><strong>Sender:</strong> ${escapeHtml(name)} (&lt;${escapeHtml(email)}&gt;)</p>
              <p><strong>Department:</strong> ${toEmail}</p>
              <p><strong>Category:</strong> ${escapeHtml(category)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
              <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0; white-space: pre-wrap; font-size: 14px;">${escapeHtml(message)}</div>
            </div>`,
          }),
        });
      } catch (sendErr) {
        console.error("Resend delivery failed:", sendErr);
      }
    }

    return NextResponse.json({ success: true, id: savedId });
  } catch (err: any) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Failed to save contact message." }, { status: 500 });
  }
}
