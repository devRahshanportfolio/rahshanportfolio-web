import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { ensureSchema, getPool, isDbConfigured } from "@/lib/db";
import {
  getBenefits,
  getFaqs,
  getLegalPage,
  getProcessSteps,
  getResults,
} from "@/lib/content";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [benefits, processSteps, results, faqs, privacy, terms] =
    await Promise.all([
      getBenefits(),
      getProcessSteps(),
      getResults(),
      getFaqs(),
      getLegalPage("privacy-policy"),
      getLegalPage("terms-of-service"),
    ]);

  return NextResponse.json({
    benefits,
    processSteps,
    results,
    faqs,
    legalPages: [privacy, terms].filter(Boolean),
  });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "TiDB MySQL not configured" }, { status: 400 });
  }

  try {
    const { type, items } = await req.json();
    await ensureSchema();
    const pool = getPool();

    if (type === "benefits") {
      await pool.query("DELETE FROM rn_benefits");
      for (let idx = 0; idx < items.length; idx++) {
        const b = items[idx];
        await pool.query(
          "INSERT INTO rn_benefits (title, description, variant, image_url, sort_order) VALUES (?, ?, ?, ?, ?)",
          [b.title, b.description, b.variant || "default", b.image_url || "", idx + 1]
        );
      }
    } else if (type === "processSteps") {
      await pool.query("DELETE FROM rn_process_steps");
      for (let idx = 0; idx < items.length; idx++) {
        const s = items[idx];
        await pool.query(
          "INSERT INTO rn_process_steps (step_number, tab_label, title, description, sort_order) VALUES (?, ?, ?, ?, ?)",
          [idx + 1, s.tab_label || `Step ${idx + 1}`, s.title, s.description, idx + 1]
        );
      }
    } else if (type === "results") {
      await pool.query("DELETE FROM rn_results");
      for (let idx = 0; idx < items.length; idx++) {
        const r = items[idx];
        await pool.query(
          "INSERT INTO rn_results (quote, author_name, author_meta, before_image_url, after_image_url, before_position, after_position, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
          [
            r.quote,
            r.author_name,
            r.author_meta,
            r.before_image_url || "",
            r.after_image_url || "",
            r.before_position != null ? Number(r.before_position) : 20,
            r.after_position != null ? Number(r.after_position) : 20,
            idx + 1,
          ]
        );
      }
    } else if (type === "faqs") {
      await pool.query("DELETE FROM rn_faqs");
      for (let idx = 0; idx < items.length; idx++) {
        const f = items[idx];
        await pool.query(
          "INSERT INTO rn_faqs (question, answer, sort_order) VALUES (?, ?, ?)",
          [f.question, f.answer, idx + 1]
        );
      }
    } else if (type === "legalPages") {
      for (const p of items) {
        await pool.query(
          `INSERT INTO rn_legal_pages (slug, title, subtitle, content, last_updated)
           VALUES (?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE title=VALUES(title), subtitle=VALUES(subtitle), content=VALUES(content), last_updated=VALUES(last_updated)`,
          [p.slug, p.title, p.subtitle || "", p.content || "", p.last_updated || ""]
        );
      }
      revalidatePath("/legal/privacy-policy");
      revalidatePath("/legal/terms-of-service");
    } else {
      return NextResponse.json({ error: "Unknown section type" }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/results");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Update section error:", error);
    return NextResponse.json({ error: "Failed to save section" }, { status: 500 });
  }
}

