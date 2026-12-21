import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { RowDataPacket } from "mysql2/promise";
import { ensureSchema, getPool, isDbConfigured } from "@/lib/db";
import { createSessionToken, setAdminCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    if (!isDbConfigured()) {
      const envEmail = process.env.ADMIN_EMAIL || "admin@rn-training.com";
      const envPass = process.env.ADMIN_PASSWORD || "Admin@123";
      if (email === envEmail && password === envPass) {
        const token = await createSessionToken({
          id: 1,
          email: envEmail,
          name: "RN Admin",
        });
        await setAdminCookie(token);
        return NextResponse.json({
          user: { id: 1, email: envEmail, name: "RN Admin" },
          dbConfigured: false,
        });
      }
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, email, name, password_hash FROM rn_admins WHERE email = ? LIMIT 1",
      [String(email).trim().toLowerCase()]
    );

    if (!rows.length) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const admin = rows[0];
    const valid = await bcrypt.compare(String(password), String(admin.password_hash));
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const user = {
      id: Number(admin.id),
      email: String(admin.email),
      name: String(admin.name),
    };
    const token = await createSessionToken(user);
    await setAdminCookie(token);

    return NextResponse.json({ user, dbConfigured: true });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Authentication failed. Check your database connection." },
      { status: 500 }
    );
  }
}

