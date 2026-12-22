import { Stack } from "./Stack.jsx";
import { breakpointClasses } from "./breakpoints.js";

// A grid whose column count and gaps can change per breakpoint, e.g. columns={{ base: 1, "@1000": 2 }} gap={6}.
// Every other prop goes to Stack.
export function ResponsiveGrid({
  columns,
  gap,
  gapX,
  gapY,
  className,
  ...props
}) {
  const grid = [
    "grid",
    ...breakpointClasses("grid-cols-", columns),
    ...breakpointClasses("gap-", gap),
    ...breakpointClasses("gap-x-", gapX),
    ...breakpointClasses("gap-y-", gapY),
  ];
  return (
    <Stack
      className={[...grid, className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
