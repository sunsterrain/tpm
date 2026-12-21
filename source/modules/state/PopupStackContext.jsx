import "react/jsx-runtime";
import * as React from "react";
let a = (0, React.createContext)();
function PopupStackContext_U({
  children
}) {
  let [s, i] = React.useState([]),
    n = React.useMemo(() => ({
      openingPopupIDs: s,
      setOpeningPopupIDs: i
    }), [s, i]);
  return <a.Provider value={n}>{children}</a.Provider>;
}
const PopupStackContext_D = () => React.useContext(a);
export { PopupStackContext_U, PopupStackContext_D };
