import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { StorageUnavailableError } from "@/lib/storage";

/** Maps a thrown error to a JSON response the admin UI can show to the editor. */
export function cmsError(error: unknown, fallbackMessage: string, status = 500) {
  if (error instanceof StorageUnavailableError) {
    return NextResponse.json({ error: error.message }, { status: 503 });
  }
  return NextResponse.json({ error: fallbackMessage }, { status });
}

/** Refresh every cached public page after CMS content changes. */
export function revalidateSite() {
  try {
    revalidatePath("/", "layout");
  } catch (err) {
    console.warn("[CMS] revalidatePath failed:", err);
  }
}
