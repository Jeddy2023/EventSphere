// ─── Cloudinary Upload Utility ────────────────────────────────────────────────
// Uploads a file directly to Cloudinary from the frontend
// Returns the secure URL — only the URL is sent to the backend

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "demo";
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "eventsphere";

export interface CloudinaryUploadResult {
  secure_url: string;
  public_id: string;
  thumbnail_url: string;
  format: string;
  resource_type: string;
  bytes: number;
}

export async function uploadToCloudinary(
  file: File,
  folder = "eventsphere"
): Promise<CloudinaryUploadResult> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);
  formData.append("folder", folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

  const response = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || "Cloudinary upload failed");
  }

  return response.json();
}

export function getCloudinaryThumbnail(url: string, width = 400): string {
  if (!url.includes("cloudinary.com")) return url;
  return url.replace("/upload/", `/upload/w_${width},c_fill,q_auto,f_auto/`);
}
