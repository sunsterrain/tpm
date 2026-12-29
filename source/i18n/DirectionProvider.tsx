import type { ReactNode } from "react"; import { createContext, useContext } from "react";

const DirectionContext = createContext<any>(undefined);
export const Provider = (props: { dir: string; children?: ReactNode }) => {
  const { dir, children } = props;
  return <DirectionContext.Provider value={dir}>{children}</DirectionContext.Provider>;
};

function useDirection(directionOverride: boolean) {
  const contextDirection = useContext(DirectionContext);
  return directionOverride || contextDirection || "ltr";
}
