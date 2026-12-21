import "react/jsx-runtime";
import * as React from "react";
let value = (0, React.createContext)();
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
