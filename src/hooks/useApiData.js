import { useContext } from "react";
import { ApiDataContext } from "../context/ApiDataContext.jsx";

export function useApiData() {
  const ctx = useContext(ApiDataContext);
  if (!ctx) throw new Error("useApiData must be used inside ApiDataProvider");
  return ctx;
}
