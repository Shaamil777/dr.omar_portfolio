import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteContent, saveSiteContent } from "@/lib/storage";
import { cmsError, revalidateSite } from "@/lib/cms-api";
import { isSiteContentKey, type SiteContentKey } from "@/constants/siteContent";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const key = searchParams.get("key");

    if (key) {
      if (!isSiteContentKey(key)) {
        return NextResponse.json({ error: `Unknown site content key: ${key}` }, { status: 400 });
      }
      const data = await getSiteContent(key);
      return NextResponse.json({ success: true, key, data });
    }

    const [ventures, homeTestimonials] = await Promise.all([
      getSiteContent("ventures"),
      getSiteContent("homeTestimonials"),
    ]);

    return NextResponse.json({
      success: true,
      data: { ventures, homeTestimonials },
    });
  } catch (error) {
    console.error("Error fetching site content:", error);
    return NextResponse.json({ error: "Failed to fetch site content" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const isAuth = await getAdminSession();
    if (!isAuth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as { key?: string; data?: unknown };
    if (!body.key || !isSiteContentKey(body.key)) {
      return NextResponse.json({ error: "Valid site content key is required" }, { status: 400 });
    }
    if (!Array.isArray(body.data)) {
      return NextResponse.json({ error: "Data must be an array" }, { status: 400 });
    }

    await saveSiteContent(body.key as SiteContentKey, body.data);
    revalidateSite();

    return NextResponse.json({ success: true, key: body.key, data: body.data });
  } catch (error) {
    console.error("Error updating site content:", error);
    return cmsError(error, "Failed to save site content");
  }
}
