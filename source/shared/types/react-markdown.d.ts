import type * as React from "react";

// react-markdown 8 still looks for the global JSX namespace, which React 19 moved into the module.
declare global {
  namespace JSX {
    type Element = React.JSX.Element;
    type ElementClass = React.JSX.ElementClass;
    interface IntrinsicElements extends React.JSX.IntrinsicElements {}
  }
}
