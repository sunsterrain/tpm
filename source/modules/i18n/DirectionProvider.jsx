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
function useDirection(directionOverride) {
  const contextDirection = useContext(DirectionContext);
  return directionOverride || contextDirection || "ltr";
}
export { Provider };
