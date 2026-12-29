import { v2 as cloudinary } from "cloudinary";

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

export function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  return cloudinary;
}

/**
 * Uploads an image or video buffer to Cloudinary with automatic compression
 * and smart resizing so stored assets stay lightweight and fast.
 */
export async function uploadBufferToCloudinary(
  buffer: Buffer,
  resourceType: "image" | "video" | "auto" = "auto"
): Promise<{ url: string; public_id: string }> {
  const cld = configureCloudinary();

  const transformation =
    resourceType === "video"
      ? [{ width: 1280, crop: "limit", quality: "auto:good", fetch_format: "mp4" }]
      : [{ width: 1920, crop: "limit", quality: "auto:good", fetch_format: "auto" }];

  return new Promise((resolve, reject) => {
    const stream = cld.uploader.upload_stream(
      {
        folder: "rn-training",
        resource_type: resourceType,
        transformation,
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Cloudinary upload failed"));
          return;
        }
        resolve({
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    );
    stream.end(buffer);
  });
}

/**
 * Extracts { publicId, resourceType } from a Cloudinary URL belonging to
 * this app's configured cloud_name. Returns null for non-Cloudinary or external URLs.
 */
export function extractCloudinaryAsset(
  url: string | null | undefined
): { publicId: string; resourceType: "image" | "video" } | null {
  if (!url || typeof url !== "string") return null;
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  if (!cloudName) return null;

  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname !== "res.cloudinary.com") return null;

    // Path format: /<cloud_name>/<resource_type>/upload/(optional transforms)/v<digits>/<public_id>.<ext>
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments.length < 4) return null;
    if (segments[0] !== cloudName) return null;

    const rawType = segments[1];
    const resourceType: "image" | "video" =
      rawType === "video" ? "video" : "image";

    const uploadIdx = segments.indexOf("upload");
    if (uploadIdx === -1) return null;

    let afterUpload = segments.slice(uploadIdx + 1);
    // Strip transformation segments before version (v123456) if present
    const versionIdx = afterUpload.findIndex((s) => /^v\d+$/.test(s));
    if (versionIdx !== -1) {
      afterUpload = afterUpload.slice(versionIdx + 1);
    }

    if (!afterUpload.length) return null;
    const joined = afterUpload.join("/");
    // Remove file extension (.jpg, .png, .webp, .mp4, etc.)
    const publicId = joined.replace(/\.[^/.]+$/, "");
    if (!publicId) return null;

    return { publicId, resourceType };
  } catch {
    return null;
  }
}

export async function deleteFromCloudinaryByUrl(
  url: string | null | undefined
): Promise<boolean> {
  if (!isCloudinaryConfigured()) return false;
  const asset = extractCloudinaryAsset(url);
  if (!asset) return false;

  try {
    const cld = configureCloudinary();
    await cld.uploader.destroy(asset.publicId, {
      resource_type: asset.resourceType,
      invalidate: true,
    });
    return true;
  } catch (err) {
    console.error("Cloudinary delete error:", err);
    return false;
  }
}

export async function deleteManyFromCloudinary(
  urls: (string | null | undefined)[]
): Promise<void> {
  const unique = Array.from(new Set(urls.filter(Boolean) as string[]));
  await Promise.all(unique.map((u) => deleteFromCloudinaryByUrl(u)));
}
