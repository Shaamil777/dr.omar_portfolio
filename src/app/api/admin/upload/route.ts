import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { isCloudinaryConfigured, uploadToCloudinary } from "@/lib/cloudinary";
import fs from "fs/promises";
import path from "path";

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

export async function POST(request: Request) {
  try {
    const isAuth = await getAdminSession();
    if (!isAuth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const safeExt = ALLOWED_TYPES[file.type];
    if (!safeExt) {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload a JPG, PNG, WebP, GIF or AVIF image." },
        { status: 415 }
      );
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "Image is too large. Maximum size is 8 MB." },
        { status: 413 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Option 1: Cloudinary Upload (If credentials provided in env)
    if (isCloudinaryConfigured()) {
      try {
        const result = await uploadToCloudinary(buffer, file.name, "dr_omar_portfolio/uploads");
        return NextResponse.json({
          success: true,
          url: result.url,
          fileName: result.publicId,
          provider: "cloudinary",
        });
      } catch (cloudinaryError) {
        console.error("Cloudinary upload failed:", cloudinaryError);
        // On serverless hosting there is no writable disk, so report the real problem
        if (process.env.VERCEL) {
          return NextResponse.json(
            { error: "Image upload to Cloudinary failed. Please try again or check the Cloudinary credentials." },
            { status: 502 }
          );
        }
        // Locally, fall through to disk storage below
      }
    } else if (process.env.VERCEL) {
      return NextResponse.json(
        {
          error:
            "Image storage is not configured on the server. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in the hosting environment variables.",
        },
        { status: 503 }
      );
    }

    // Option 2: Local disk (development only)
    const baseName = path
      .basename(file.name, path.extname(file.name))
      .replace(/[^\w-]/g, "_")
      .slice(0, 60);
    const uniqueName = `${baseName || "image"}_${Date.now()}${safeExt}`;

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, uniqueName), buffer);

    return NextResponse.json({
      success: true,
      url: `/uploads/${uniqueName}`,
      fileName: uniqueName,
      provider: "local",
      note: "Saved to local disk (development). Configure Cloudinary for production.",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 }
    );
  }
}
