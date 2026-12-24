import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// backend/uploads  (files are saved here, and are NOT committed to Git)
export const UPLOAD_ROOT = path.join(__dirname, "../../uploads");