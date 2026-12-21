import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { isCloudinaryConfigured } from "@/lib/cloudinary";

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({
    authenticated: Boolean(session),
    user: session,
    dbConfigured: isDbConfigured(),
    cloudinaryConfigured: isCloudinaryConfigured(),
  });
}

