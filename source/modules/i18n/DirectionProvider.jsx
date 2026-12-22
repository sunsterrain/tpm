import { createContext, useContext } from "react";
const DirectionContext = createContext(undefined);
const Provider = (props) => {
  const { dir, children } = props;
  return (
    <DirectionContext.Provider value={dir}>
      {children}
    </DirectionContext.Provider>
  );
};
function useDirection(value2) {
  const value3 = useContext(DirectionContext);
  return value2 || value3 || "ltr";
}
export { Provider };
