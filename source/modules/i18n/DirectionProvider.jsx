import * as React from "react";
import "react/jsx-runtime";
var value = React.createContext(undefined);
const Provider = (props) => {
  let { dir, children } = props;
  return <value.Provider value={dir}>{children}</value.Provider>;
};
function useDirection(value2) {
  let value3 = React.useContext(value);
  return value2 || value3 || "ltr";
}
export { Provider };
