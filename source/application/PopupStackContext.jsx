import { createContext, useContext, useMemo, useState } from "react";

const PopupStackContext = createContext();
export function PopupStackProvider({ children }) {
  const [openingPopupIDs, setOpeningPopupIDs] = useState([]);
  const contextValue = useMemo(
    () => ({
      openingPopupIDs,
      setOpeningPopupIDs,
    }),
    [openingPopupIDs, setOpeningPopupIDs],
  );
  return (
    <PopupStackContext.Provider value={contextValue}>
      {children}
    </PopupStackContext.Provider>
  );
}

export const usePopupStack = () => useContext(PopupStackContext);
