import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { RowDataPacket } from "mysql2/promise";
import { getAdminSession } from "@/lib/auth";
import { ensureSchema, getPool, isDbConfigured } from "@/lib/db";
import { getPrograms } from "@/lib/content";
import { deleteFromCloudinaryByUrl } from "@/lib/cloudinary";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const programs = await getPrograms();
  return NextResponse.json(programs);
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "TiDB MySQL not configured" }, { status: 400 });
  }

  try {
    const p = await req.json();
    await ensureSchema();
    const pool = getPool();
    await pool.query(
      `INSERT INTO rn_programs (slug, title, short_description, level, duration, tags, image_url, overview, availability_note, included_items, included_heading, cta_button_text, results_heading, result_quote, result_author, result_meta, ready_heading, ready_subtitle, other_programs_heading, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        p.slug,
        p.title,
        p.short_description,
        p.level,
        p.duration,
        p.tags || "",
        p.image_url || "",
        p.overview || "",
        p.availability_note || "",
        JSON.stringify(Array.isArray(p.included_items) ? p.included_items : []),
        p.included_heading || "",
        p.cta_button_text || "",
        p.results_heading || "",
        p.result_quote || "",
        p.result_author || "",
        p.result_meta || "",
        p.ready_heading || "",
        p.ready_subtitle || "",
        p.other_programs_heading || "",
        Number(p.sort_order || 0),
      ]
    );
    revalidatePath("/");
    revalidatePath(`/programs/${p.slug}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Create program error:", error);
    return NextResponse.json({ error: "Failed to create program" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "TiDB MySQL not configured" }, { status: 400 });
  }

  try {
    const p = await req.json();
    await ensureSchema();
    const pool = getPool();
    await pool.query(
      `UPDATE rn_programs SET slug=?, title=?, short_description=?, level=?, duration=?, tags=?, image_url=?, overview=?, availability_note=?, included_items=?, included_heading=?, cta_button_text=?, results_heading=?, result_quote=?, result_author=?, result_meta=?, ready_heading=?, ready_subtitle=?, other_programs_heading=?, sort_order=? WHERE id=?`,
      [
        p.slug,
        p.title,
        p.short_description,
        p.level,
        p.duration,
        p.tags || "",
        p.image_url || "",
        p.overview || "",
        p.availability_note || "",
        JSON.stringify(Array.isArray(p.included_items) ? p.included_items : []),
        p.included_heading || "",
        p.cta_button_text || "",
        p.results_heading || "",
        p.result_quote || "",
        p.result_author || "",
        p.result_meta || "",
        p.ready_heading || "",
        p.ready_subtitle || "",
        p.other_programs_heading || "",
        Number(p.sort_order || 0),
        Number(p.id),
      ]
    );
    revalidatePath("/");
    revalidatePath(`/programs/${p.slug}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Update program error:", error);
    return NextResponse.json({ error: "Failed to update program" }, { status: 500 });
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
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT image_url FROM rn_programs WHERE id = ? LIMIT 1",
      [Number(id)]
    );
    await pool.query("DELETE FROM rn_programs WHERE id = ?", [Number(id)]);
    if (rows.length && rows[0].image_url) {
      await deleteFromCloudinaryByUrl(String(rows[0].image_url));
    }
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete program error:", error);
    return NextResponse.json({ error: "Failed to delete program" }, { status: 500 });
  }
}

