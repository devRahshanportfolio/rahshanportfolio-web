import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, getPool, isDbConfigured } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const program_interest = String(body.program_interest || "").trim();
    const primary_goal = String(body.primary_goal || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !program_interest || !primary_goal || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (isDbConfigured()) {
      await ensureSchema();
      const pool = getPool();
      await pool.query(
        `INSERT INTO rn_inquiries (name, email, program_interest, primary_goal, message)
         VALUES (?, ?, ?, ?, ?)`,
        [name, email, program_interest, primary_goal, message]
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Inquiry received! We'll reply within 24 hours.",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry. Please try again." },
      { status: 500 }
    );
  }
}

