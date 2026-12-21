import { NextRequest, NextResponse } from "next/server";
import { RowDataPacket } from "mysql2/promise";
import { getAdminSession } from "@/lib/auth";
import { ensureSchema, getPool, isDbConfigured } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) return NextResponse.json([]);

  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM rn_inquiries ORDER BY created_at DESC LIMIT 200"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Fetch inquiries error:", error);
    return NextResponse.json({ error: "Failed to load inquiries" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "TiDB MySQL not configured" }, { status: 400 });
  }

  try {
    const { id, status } = await req.json();
    await ensureSchema();
    const pool = getPool();
    await pool.query("UPDATE rn_inquiries SET status = ? WHERE id = ?", [
      String(status),
      Number(id),
    ]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Update inquiry error:", error);
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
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
    await pool.query("DELETE FROM rn_inquiries WHERE id = ?", [Number(id)]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete inquiry error:", error);
    return NextResponse.json({ error: "Failed to delete inquiry" }, { status: 500 });
  }
}

