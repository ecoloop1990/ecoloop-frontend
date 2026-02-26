/**
 * Backend API base URL. Used by auth, listings, transactions, scan.
 * Set VITE_SCAN_API_URL in .env for local dev; production build falls back to this URL so Render works without env.
 */
const DEFAULT_API_URL = "https://ecoloop-backend-1rqo.onrender.com";

export function getApiBaseUrl() {
  const fromEnv =
    typeof import.meta !== "undefined" && import.meta.env?.VITE_SCAN_API_URL
      ? String(import.meta.env.VITE_SCAN_API_URL).trim().replace(/\/$/, "")
      : "";
  return fromEnv || DEFAULT_API_URL;
}
