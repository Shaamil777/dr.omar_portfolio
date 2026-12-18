import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  isCloudinaryConfigured,
  listCloudinaryImages,
  deleteFromCloudinary,
} from "@/lib/cloudinary";
import fs from "fs/promises";
import path from "path";

export type MediaItem = {
  id: string;
  url: string;
  name: string;
  folder: string;
  provider: "cloudinary" | "local";
  deletable: boolean;
  bytes?: number;
};

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".svg"]);

async function scanPublicDir(relDir: string, folderLabel: string, deletable: boolean): Promise<MediaItem[]> {
  const fullDir = path.join(process.cwd(), "public", relDir);
  const items: MediaItem[] = [];

  async function walk(dir: string, urlPrefix: string) {
    let entries;
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath, `${urlPrefix}/${entry.name}`);
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        if (!IMAGE_EXTS.has(ext)) continue;
        let bytes: number | undefined;
        try {
          const stat = await fs.stat(fullPath);
          bytes = stat.size;
        } catch {
          // ignore
        }
        const url = `${urlPrefix}/${entry.name}`;
        items.push({
          id: url,
          url,
          name: entry.name,
          folder: folderLabel,
          provider: "local",
          deletable,
          bytes,
        });
      }
    }
  }

  await walk(fullDir, `/${relDir.replace(/\\/g, "/")}`);
  return items;
}

export async function GET() {
  try {
    const isAuth = await getAdminSession();
    if (!isAuth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const cloudinaryConfigured = isCloudinaryConfigured();
    let cloudinaryItems: MediaItem[] = [];
    let cloudinaryError: string | null = null;

    if (cloudinaryConfigured) {
      try {
        const assets = await listCloudinaryImages("dr_omar_portfolio");
        cloudinaryItems = assets.map((a) => ({
          id: a.publicId,
          url: a.url,
          name: a.publicId.split("/").pop() || a.publicId,
          folder: "Cloudinary",
          provider: "cloudinary",
          deletable: true,
          bytes: a.bytes,
        }));
      } catch (err) {
        console.error("Failed to list Cloudinary images:", err);
        cloudinaryError = "Could not reach Cloudinary API to list existing uploads.";
      }
    }

    const [uploads, generated, blogs, programmes, logos, about] = await Promise.all([
      scanPublicDir("uploads", "Local Uploads", true),
      scanPublicDir("images/generated", "Generated Scenes & Portraits", false),
      scanPublicDir("images/blogs", "Blog Images", false),
      scanPublicDir("images/programmes", "Programme Images", false),
      scanPublicDir("logos", "Brand Logos", false),
      scanPublicDir("images/about", "About Page Images", false),
    ]);

    return NextResponse.json({
      success: true,
      cloudinaryConfigured,
      cloudinaryError,
      items: [...cloudinaryItems, ...uploads, ...generated, ...blogs, ...programmes, ...logos, ...about],
    });
  } catch (error) {
    console.error("Error listing media:", error);
    return NextResponse.json({ error: "Failed to list media" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const isAuth = await getAdminSession();
    if (!isAuth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as { id?: string; provider?: string };
    if (!body.id || !body.provider) {
      return NextResponse.json({ error: "id and provider are required" }, { status: 400 });
    }

    if (body.provider === "cloudinary") {
      const ok = await deleteFromCloudinary(body.id);
      if (!ok) {
        return NextResponse.json({ error: "Failed to delete from Cloudinary" }, { status: 500 });
      }
      return NextResponse.json({ success: true });
    }

    // Only allow deleting user-uploaded local files under /uploads/
    if (body.provider === "local" && body.id.startsWith("/uploads/")) {
      const safeName = path.basename(body.id);
      const target = path.join(process.cwd(), "public", "uploads", safeName);
      await fs.unlink(target);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { error: "Built-in site assets cannot be deleted from the browser." },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error deleting media:", error);
    return NextResponse.json({ error: "Failed to delete media" }, { status: 500 });
  }
}
