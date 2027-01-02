import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { ensureSchema, getPool, isDbConfigured } from "@/lib/db";
import { getSiteSettings } from "@/lib/content";
import { deleteManyFromCloudinary } from "@/lib/cloudinary";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const settings = await getSiteSettings();
  return NextResponse.json(settings);
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "TiDB MySQL is not configured in .env yet." },
      { status: 400 }
    );
  }

  try {
    const data = await req.json();
    await ensureSchema();
    const prev = await getSiteSettings();
    const pool = getPool();
    await pool.query(
      `INSERT INTO rn_site_settings (id, data) VALUES (1, ?)
       ON DUPLICATE KEY UPDATE data = VALUES(data)`,
      [JSON.stringify(data)]
    );

    const mediaKeys = [
      "hero_video_url",
      "hero_mobile_video_url",
      "hero_poster_url",
      "featured_avatar_url",
      "coach_image_url",
      "contact_bg_url",
    ] as const;
    const removedUrls = mediaKeys
      .map((k) => (prev[k] && prev[k] !== data[k] ? prev[k] : null))
      .filter(Boolean) as string[];
    if (removedUrls.length) {
      await deleteManyFromCloudinary(removedUrls);
    }

    revalidatePath("/");
    revalidatePath("/results");
    revalidatePath("/insights");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Update settings error:", error);
    return NextResponse.json(
      { error: "Failed to save settings" },
      { status: 500 }
    );
  }
}

