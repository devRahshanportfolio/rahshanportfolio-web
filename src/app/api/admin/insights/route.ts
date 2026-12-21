import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { ensureSchema, getPool, isDbConfigured } from "@/lib/db";
import { getInsights } from "@/lib/content";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const insights = await getInsights();
  return NextResponse.json(insights);
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "TiDB MySQL not configured" }, { status: 400 });
  }

  try {
    const i = await req.json();
    await ensureSchema();
    const pool = getPool();
    await pool.query(
      `INSERT INTO rn_insights (slug, title, category, published_date, read_time, author_name, excerpt, content, cover_image_url, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        i.slug,
        i.title,
        i.category,
        i.published_date,
        i.read_time,
        i.author_name || "RN",
        i.excerpt || "",
        i.content || "",
        i.cover_image_url || "",
        Number(i.sort_order || 0),
      ]
    );
    revalidatePath("/insights");
    revalidatePath(`/insights/${i.slug}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Create insight error:", error);
    return NextResponse.json({ error: "Failed to create insight" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "TiDB MySQL not configured" }, { status: 400 });
  }

  try {
    const i = await req.json();
    await ensureSchema();
    const pool = getPool();
    await pool.query(
      `UPDATE rn_insights SET slug=?, title=?, category=?, published_date=?, read_time=?, author_name=?, excerpt=?, content=?, cover_image_url=?, sort_order=? WHERE id=?`,
      [
        i.slug,
        i.title,
        i.category,
        i.published_date,
        i.read_time,
        i.author_name || "RN",
        i.excerpt || "",
        i.content || "",
        i.cover_image_url || "",
        Number(i.sort_order || 0),
        Number(i.id),
      ]
    );
    revalidatePath("/insights");
    revalidatePath(`/insights/${i.slug}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Update insight error:", error);
    return NextResponse.json({ error: "Failed to update insight" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "TiDB MySQL not configured" }, { status: 400 });
  }

  try {
    const { id } = await req.json();
    await ensureSchema();
    const pool = getPool();
    await pool.query("DELETE FROM rn_insights WHERE id = ?", [Number(id)]);
    revalidatePath("/insights");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete insight error:", error);
    return NextResponse.json({ error: "Failed to delete insight" }, { status: 500 });
  }
}

