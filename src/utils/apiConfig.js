/**
 * Backend API base URL. Used by auth, listings, transactions, scan.
 * Only this endpoint is used; no .env override.
 */
const API_BASE_URL = "https://ecoloop-backend-1rqo.onrender.com";

export function getApiBaseUrl() {
  return API_BASE_URL;
}
