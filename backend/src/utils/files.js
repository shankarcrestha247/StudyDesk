import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// backend/uploads  (uploaded files are saved here, and are NOT committed to Git)
export const UPLOAD_ROOT = fileURLToPath(new URL("../../uploads", import.meta.url));
export const AVATAR_DIR = path.join(UPLOAD_ROOT, "avatars");
export const COVER_DIR = path.join(UPLOAD_ROOT, "covers");
export const MATERIAL_DIR = path.join(UPLOAD_ROOT, "materials");

// Turns "/uploads/avatars/x.png" into a real path, but only inside the uploads folder.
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

// Reads the first bytes of a file.
async function readFirstBytes(filePath, count) {
  const handle = await fs.open(filePath, "r");
  try {
    const { buffer } = await handle.read(Buffer.alloc(count), 0, count, 0);
    return buffer;
  } finally {
    await handle.close();
  }
}

// Checks the first bytes of the file. The file name and type sent by the 
// browser can be faked, but the real bytes cannot.
export async function isRealImage(filePath) {
  const buffer = await readFirstBytes(filePath, 12);
  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  const isPng = buffer
    .subarray(0, 8)
    .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isWebp =
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP";
  return isJpeg || isPng || isWebp;
}

// Every real PDF file starts with "%PDF-".
export async function isRealPdf(filePath) {
  const buffer = await readFirstBytes(filePath, 5);
  return buffer.toString("ascii") === "%PDF-";
}

export function cleanFileName(name) {
  const baseName = path.basename(String(name || ""));
  const safe = baseName.replace(/[^\w .()-]/g, "_").slice(0, 100);
  return safe || "study-material.pdf";
}