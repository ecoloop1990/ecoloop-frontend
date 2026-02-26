/**
 * Auth API – frontend client for register/login with backend.
 * Base URL from VITE_SCAN_API_URL (same backend as scan).
 */

import { getFriendlyMessage } from "../utils/errorMessages";
import { getApiBaseUrl } from "../utils/apiConfig";

/**
 * Register a new user via backend.
 * Request body matches backend: name, email, password, confirmPassword, role, username, termsAccepted.
 * @param {{ name: string, email: string, password: string, confirmPassword: string, role: 'buyer'|'seller', username: string, termsAccepted: boolean }} payload
 * @returns {Promise<object>} API response
 * @throws {Error} on validation or server error
 */
export async function registerUser(payload) {
  const base = getApiBaseUrl();
  const url = `${base}/api/v1/auth/register`;
  const body = {
    name: (payload.name || "").trim(),
    email: (payload.email || "").trim().toLowerCase(),
    password: payload.password,
    confirmPassword: payload.confirmPassword,
    role: payload.role === "buyer" ? "buyer" : "seller",
    username: (payload.username || "").trim().toLowerCase().replace(/\s+/g, ""),
    termsAccepted: Boolean(payload.termsAccepted),
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const details = Array.isArray(data.details) ? data.details : [];
    const raw = details[0]?.message || data.message || data.error || "";
    const msg = getFriendlyMessage(res.status, raw);
    const err = new Error(msg);
    err.details = details;
    err.status = res.status;
    throw err;
  }

  return data;
}

/**
 * Login via backend.
 * @param {{ email: string, password: string }} payload
 * @returns {Promise<{ message: string, user: { id: string, name: string, email: string, role: string, username: string, createdAt?: string, updatedAt?: string }, token: string }>}
 * @throws {Error} with .details for validation errors
 */
export async function loginUser(payload) {
  const base = getApiBaseUrl();
  const url = `${base}/api/v1/auth/login`;
  const body = {
    email: (payload.email || "").trim().toLowerCase(),
    password: payload.password,
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  let data = {};
  try {
    const text = await res.text();
    if (text && text.trim()) {
      const cleaned = text.trim().replace(/^\uFEFF/, "");
      data = JSON.parse(cleaned);
    }
  } catch {
    data = {};
  }

  if (!res.ok) {
    const details = Array.isArray(data.details) ? data.details : [];
    const raw = details[0]?.message || data.message || data.error || "";
    const msg = getFriendlyMessage(res.status, raw);
    const err = new Error(msg);
    err.details = details;
    err.status = res.status;
    throw err;
  }

  const token =
    data.token ??
    data.accessToken ??
    data.jwt ??
    data.Token ??
    data.access_token ??
    data.data?.token ??
    data.data?.accessToken ??
    data.result?.token ??
    data.body?.token;
  let user =
    data.user ??
    data.User ??
    data.data?.user ??
    data.data?.User ??
    data.data?.userProfile ??
    data.result?.user ??
    data.body?.user;
  if (user && Array.isArray(user)) user = user[0];
  if (typeof user === "object" && user !== null && !user.email && user.data) user = user.data;
  const tokenFinal = token || (typeof user === "object" && user && (user.token || user.accessToken));

  if (!tokenFinal || !user || typeof user !== "object") {
    const err = new Error("The server did not return a valid session. Please try again or contact support.");
    err.status = 502;
    throw err;
  }

  return { ...data, token: tokenFinal, user };
}
