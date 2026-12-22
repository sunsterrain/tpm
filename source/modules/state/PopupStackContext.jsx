import "react/jsx-runtime";
import * as React from "react";
import { createContext } from "react";
let value = createContext();
function PopupStackProvider({ children }) {
  let [items, setItems] = React.useState([]),
    value2 = React.useMemo(
      () => ({
        openingPopupIDs: items,
        setOpeningPopupIDs: setItems,
      }),
      [items, setItems],
    );
  return <value.Provider value={value2}>{children}</value.Provider>;
}
const usePopupStack = () => React.useContext(value);
export { PopupStackProvider, usePopupStack };
