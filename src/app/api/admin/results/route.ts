import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { getAdminSession } from "@/lib/auth";
import { ensureSchema, getPool, isDbConfigured } from "@/lib/db";
import { deleteManyFromCloudinary } from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "TiDB MySQL not configured" }, { status: 400 });
  }

  try {
    const r = await req.json();
    await ensureSchema();
    const pool = getPool();
    const [res] = await pool.query<ResultSetHeader>(
      `INSERT INTO rn_results (quote, author_name, author_meta, before_image_url, after_image_url, before_position, after_position, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        r.quote || "",
        r.author_name || "",
        r.author_meta || "",
        r.before_image_url || "",
        r.after_image_url || "",
        r.before_position != null ? Number(r.before_position) : 20,
        r.after_position != null ? Number(r.after_position) : 20,
        Number(r.sort_order || 0),
      ]
    );
    revalidatePath("/");
    revalidatePath("/results");
    revalidatePath("/programs/[slug]", "page");
    return NextResponse.json({ ok: true, id: res.insertId });
  } catch (error) {
    console.error("Create result error:", error);
    return NextResponse.json({ error: "Failed to save result" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "TiDB MySQL not configured" }, { status: 400 });
  }

  try {
    const r = await req.json();
    await ensureSchema();
    const pool = getPool();
    await pool.query(
      `UPDATE rn_results
       SET quote=?, author_name=?, author_meta=?, before_image_url=?, after_image_url=?, before_position=?, after_position=?, sort_order=?
       WHERE id=?`,
      [
        r.quote || "",
        r.author_name || "",
        r.author_meta || "",
        r.before_image_url || "",
        r.after_image_url || "",
        r.before_position != null ? Number(r.before_position) : 20,
        r.after_position != null ? Number(r.after_position) : 20,
        Number(r.sort_order || 0),
        Number(r.id),
      ]
    );
    revalidatePath("/");
    revalidatePath("/results");
    revalidatePath("/programs/[slug]", "page");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Update result error:", error);
    return NextResponse.json({ error: "Failed to update result" }, { status: 500 });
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
      "SELECT before_image_url, after_image_url FROM rn_results WHERE id = ? LIMIT 1",
      [Number(id)]
    );
    await pool.query("DELETE FROM rn_results WHERE id = ?", [Number(id)]);
    if (rows.length) {
      await deleteManyFromCloudinary([
        rows[0].before_image_url,
        rows[0].after_image_url,
      ]);
    }
    revalidatePath("/");
    revalidatePath("/results");
    revalidatePath("/programs/[slug]", "page");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete result error:", error);
    return NextResponse.json({ error: "Failed to delete result" }, { status: 500 });
  }
}

