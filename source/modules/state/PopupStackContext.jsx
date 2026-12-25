import { createContext, useContext, useMemo, useState } from "react";
const PopupStackContext = createContext();
function PopupStackProvider({ children }) {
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
const usePopupStack = () => useContext(PopupStackContext);
export { PopupStackProvider, usePopupStack };
