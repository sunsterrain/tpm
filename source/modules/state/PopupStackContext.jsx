import { createContext, useContext, useMemo, useState } from "react";
const PopupStackContext = createContext();
function PopupStackProvider({ children }) {
  const [items, setItems] = useState([]);
  const contextValue = useMemo(
    () => ({
      openingPopupIDs: items,
      setOpeningPopupIDs: setItems,
    }),
    [items, setItems],
  );
  return (
    <PopupStackContext.Provider value={contextValue}>
      {children}
    </PopupStackContext.Provider>
  );
}
const usePopupStack = () => useContext(PopupStackContext);
export { PopupStackProvider, usePopupStack };
