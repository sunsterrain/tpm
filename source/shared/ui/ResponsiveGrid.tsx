import { Stack } from "./Stack.tsx";
import { breakpointClasses } from "./breakpoints.ts";
import type { StackProps } from "./Stack.tsx";

type ResponsiveGridProps = Omit<StackProps, "columns" | "gap" | "gapX" | "gapY" | "className"> & {
  columns?: number | ArrayLike<unknown> | Record<string, unknown> | { base: number; sm: number };
  gap?: number | ArrayLike<unknown> | Record<string, unknown> | { base: number; sm: number };
  gapX?: number;
  gapY?: number | { base: number; sm: number };
  className?: string;
};

// A grid whose column count and gaps can change per breakpoint, e.g. columns={{ base: 1, "@1000": 2 }} gap={6}.
// Every other prop goes to Stack.
export function ResponsiveGrid({
  columns,
  gap,
  gapX,
  gapY,
  className,
  ...props
}: ResponsiveGridProps) {
  const grid = [
    "grid",
    ...breakpointClasses("grid-cols-", columns),
    ...breakpointClasses("gap-", gap),
    ...breakpointClasses("gap-x-", gapX),
    ...breakpointClasses("gap-y-", gapY),
  ];
  return <Stack className={[...grid, className].filter(Boolean).join(" ")} {...props} />;
}
