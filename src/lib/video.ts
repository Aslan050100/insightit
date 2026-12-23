import type { Locale } from "@/lib/i18n";

export type VideoSource = {
  kind: "file" | "youtube" | "instagram" | "vk";
  /** "file" — the video itself, "instagram" — the post to open in Instagram,
   * otherwise the player URL for an <iframe>. */
  src: string;
};

/**
 * Turns the `video` field of a review into something the player can show.
 * Throws on an unknown link so a typo fails the build instead of going live.
 */
export function parseVideo(video: string, locale: Locale): VideoSource {
  if (video.startsWith("/") || /\.(mp4|webm)(\?.*)?$/i.test(video)) {
    return { kind: "file", src: video };
  }

  const url = new URL(video);
  const host = url.hostname.replace(/^(www|m)\./, "");
  const parts = url.pathname.split("/").filter(Boolean);

  if (host === "youtu.be" || host === "youtube.com") {
    const id =
      host === "youtu.be"
        ? parts[0]
        : (url.searchParams.get("v") ??
          (["shorts", "embed", "live"].includes(parts[0]) ? parts[1] : undefined));
    if (id) {
      const lang = locale === "kz" ? "kk" : "ru";
      return {
        kind: "youtube",
        src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&cc_load_policy=1&cc_lang_pref=${lang}&hl=${lang}`,
      };
    }
  }

  if (host === "instagram.com") {
    // Links from Instagram's "Share" button; Instagram redirects them itself.
    if (parts[0] === "share" && parts.length > 1) {
      return { kind: "instagram", src: `https://www.instagram.com/${parts.join("/")}/` };
    }
    const at = parts.findIndex((part) => ["reel", "reels", "p"].includes(part));
    const code = at >= 0 ? parts[at + 1] : undefined;
    if (code) {
      const type = parts[at] === "p" ? "p" : "reel";
      return { kind: "instagram", src: `https://www.instagram.com/${type}/${code}/` };
    }
  }

  if (["vk.com", "vk.ru", "vkvideo.ru"].includes(host)) {
    // A link copied from VK's "embed code" already is a player URL (it keeps
    // the access hash that some videos require).
    if (parts[0] === "video_ext.php") {
      url.searchParams.set("autoplay", "1");
      return { kind: "vk", src: url.toString() };
    }
    const match = `${url.pathname}${url.search}`.match(/(?:video|clip)(-?\d+)_(\d+)/);
    if (match) {
      return {
        kind: "vk",
        src: `https://vk.com/video_ext.php?oid=${match[1]}&id=${match[2]}&hd=2&autoplay=1`,
      };
    }
  }

  throw new Error(`Видеоотзыв: не удалось распознать ссылку на видео "${video}"`);
}
