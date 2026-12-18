import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import path from "path";

// Configure Cloudinary from environment variables
if (
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
    timeout: 60000,
  });
}

/**
 * Returns true if Cloudinary environment variables are configured.
 */
export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
}

/**
 * Uploads an image buffer directly to Cloudinary.
 */
export async function uploadToCloudinary(
  buffer: Buffer,
  originalFilename: string,
  folder: string = "dr_omar_portfolio"
): Promise<{ url: string; publicId: string; format?: string }> {
  const ext = path.extname(originalFilename);
  const baseName = path.basename(originalFilename, ext).replace(/[^\w-]/g, "_");
  const publicId = `${baseName}_${Date.now()}`;

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: publicId,
        resource_type: "image",
        overwrite: true,
      },
      (error, result: UploadApiResponse | undefined) => {
        if (error || !result) {
          return reject(error || new Error("Cloudinary upload failed"));
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          format: result.format,
        });
      }
    );

    uploadStream.end(buffer);
  });
}

export type CloudinaryAsset = {
  publicId: string;
  url: string;
  format: string;
  width?: number;
  height?: number;
  bytes?: number;
  createdAt?: string;
};

/**
 * Lists uploaded images from the portfolio folder in Cloudinary.
 */
export async function listCloudinaryImages(
  prefix: string = "dr_omar_portfolio"
): Promise<CloudinaryAsset[]> {
  if (!isCloudinaryConfigured()) return [];
  const res = await cloudinary.api.resources({
    type: "upload",
    prefix,
    resource_type: "image",
    max_results: 100,
  });
  return (res.resources || []).map((r: Record<string, unknown>) => ({
    publicId: String(r.public_id || ""),
    url: String(r.secure_url || r.url || ""),
    format: String(r.format || ""),
    width: typeof r.width === "number" ? r.width : undefined,
    height: typeof r.height === "number" ? r.height : undefined,
    bytes: typeof r.bytes === "number" ? r.bytes : undefined,
    createdAt: typeof r.created_at === "string" ? r.created_at : undefined,
  }));
}

/**
 * Deletes an image from Cloudinary by publicId.
 */
export async function deleteFromCloudinary(publicId: string): Promise<boolean> {
  if (!isCloudinaryConfigured()) return false;
  const res = await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
  return res?.result === "ok" || res?.result === "not found";
}

export { cloudinary };
