import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

const PopupStackContext = createContext<any>();
export function PopupStackProvider({ children }: { children: ReactNode }) {
  const [openingPopupIDs, setOpeningPopupIDs] = useState<any>([]);
  const contextValue = useMemo(
    () => ({
      openingPopupIDs,
      setOpeningPopupIDs,
    }),
    [openingPopupIDs, setOpeningPopupIDs],
  );
  return <PopupStackContext.Provider value={contextValue}>{children}</PopupStackContext.Provider>;
}

export const usePopupStack = () => useContext(PopupStackContext);
