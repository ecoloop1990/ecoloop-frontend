/* eslint-disable react-refresh/only-export-components */
import { createContext, useMemo, useState } from "react";

export const ApiDataContext = createContext(null);

export function ApiDataProvider({ children }) {
  const [marketplaceState, setMarketplaceState] = useState("lagos");
  const [selectedMaterialType, setSelectedMaterialType] = useState("PLASTIC");

  const value = useMemo(
    () => ({
      marketplaceState,
      setMarketplaceState,
      selectedMaterialType,
      setSelectedMaterialType,
    }),
    [marketplaceState, selectedMaterialType],
  );

  return <ApiDataContext.Provider value={value}>{children}</ApiDataContext.Provider>;
}
