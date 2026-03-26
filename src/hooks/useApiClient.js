import { apiRequest } from "../api/client.js";
import { useAuth } from "./useAuth.js";

export function useApiClient() {
  const { token, logout } = useAuth();

  return (path, options) => apiRequest(path, options, () => token, logout);
}
