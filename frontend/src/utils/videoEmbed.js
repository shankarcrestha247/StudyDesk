export function isValidHttpUrl(value) {
  if (!value || typeof value !== "string") return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function getHostname(value) {
  try {
    return new URL(value.trim()).hostname.replace(/^www\./, "");
  } catch {
    return "External link";
  }
}

/**
 * Parses a YouTube, Vimeo, or direct video URL into an embed descriptor.
 * Returns { type: "iframe" | "video" | "link", src: string } or null if empty/invalid.
 */
export function parseVideoUrl(rawUrl) {
  if (!isValidHttpUrl(rawUrl)) return null;
  const trimmed = rawUrl.trim();
  const parsed = new URL(trimmed);
  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

  // YouTube
  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const v = parsed.searchParams.get("v");
    if (v && /^[A-Za-z0-9_-]{6,}$/.test(v)) {
      return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${v}`, provider: "YouTube" };
    }
    const shortsMatch = parsed.pathname.match(/^\/(embed|shorts)\/([A-Za-z0-9_-]{6,})/);
    if (shortsMatch) {
      return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${shortsMatch[2]}`, provider: "YouTube" };
    }
  }
  if (host === "youtu.be") {
    const id = parsed.pathname.replace(/^\//, "").split("/")[0];
    if (id && /^[A-Za-z0-9_-]{6,}$/.test(id)) {
      return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}`, provider: "YouTube" };
    }
  }

  // Vimeo
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const vimeoMatch = parsed.pathname.match(/(?:\/video)?\/(\d+)/);
    if (vimeoMatch) {
      return { type: "iframe", src: `https://player.vimeo.com/video/${vimeoMatch[1]}`, provider: "Vimeo" };
    }
  }

  // Direct HTML5 video file
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
    return { type: "video", src: trimmed, provider: "Video" };
  }

  // Fallback external video link
  return { type: "link", src: trimmed, provider: getHostname(trimmed) };
}
