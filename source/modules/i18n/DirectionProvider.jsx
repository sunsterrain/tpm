import * as React from "react";
import "react/jsx-runtime";
let DirectionProviderApi;
var i = React.createContext(void 0);
const Provider = e => {
  let {
    dir,
    children
  } = e;
  return <i.Provider value={dir}>{children}</i.Provider>;
};
function useDirection(e) {
  let r = React.useContext(i);
  return e || r || "ltr";
}
DirectionProviderApi = {
  Provider,
  useDirection
};
export { DirectionProviderApi };
