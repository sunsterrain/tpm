import { Stack } from "./Stack.jsx";

// A row, vertically centred unless `align` says otherwise (`none` sets no alignment class).
// Every other prop goes to Stack.
export function Row({ align = "center", ...props }) {
  return <Stack layout="row" align={align} {...props} />;
}
