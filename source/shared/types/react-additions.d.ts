// React's own types ask for a starting value; the app also calls these without one, which starts at undefined.
import type { Context, RefObject } from "react";

declare module "react" {
  // CSS custom properties can be set in `style`.
  interface CSSProperties {
    [customProperty: `--${string}`]: string | number | undefined;
  }

  function createContext<Value>(): Context<Value | undefined>;
  function useRef<Value>(): RefObject<Value | undefined>;
}
