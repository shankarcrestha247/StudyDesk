import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const UPLOAD_ROOT = fileURLToPath(new URL("../../uploads", import.meta.url));
export const AVATAR_DIR = path.join(UPLOAD_ROOT, "avatars");

function toDiskPath(publicUrl) {
  if (typeof publicUrl !== "string" || !publicUrl.startsWith("/uploads/")) return null;
  const fullPath = path.join(UPLOAD_ROOT, publicUrl.replace("/uploads/", ""));
  return fullPath.startsWith(UPLOAD_ROOT) ? fullPath : null;
}

export async function removeUploadedFile(publicUrl) {
  const fullPath = toDiskPath(publicUrl);
  if (!fullPath) return;
  await fs.unlink(fullPath).catch(() => {});
}

// Checks the first bytes of the file. The file name and type
export async function isRealImage(filePath) {
  const handle = await fs.open(filePath, "r");
  try {
    const { buffer } = await handle.read(Buffer.alloc(12), 0, 12, 0);
    const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isPng = buffer
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    const isWebp =
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP";
    return isJpeg || isPng || isWebp;
  } finally {
    await handle.close();
  }
}