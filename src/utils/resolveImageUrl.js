const BASE_URL = import.meta.env.VITE_BASE_URL;

function resolveUrl(raw) {
  if (!raw) return "";
  const s = String(raw).trim();
  if (!s) return "";
  if (s.startsWith("http://") || s.startsWith("https://") || s.startsWith("data:")) return s;
  if (s.startsWith("/")) return BASE_URL ? `${BASE_URL.replace(/\/$/, "")}${s}` : s;
  return s;
}

export function getListingImageUrl(listing, fallback = "") {
  const raw =
    (listing && (listing.imageUrl ?? listing.image ?? listing.image_url ?? listing.thumb ?? listing.thumbnail)) || "";
  return resolveUrl(raw) || fallback;
}

