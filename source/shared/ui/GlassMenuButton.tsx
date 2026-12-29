import { Button } from "./Button.tsx";
import type { ButtonProps } from "./Button.tsx";

// A full-width translucent entry on a dark menu.
// Every other prop goes to Button.
export function GlassMenuButton({
  layout = "rowStart",
  ...props
}: Omit<ButtonProps, "layout"> & { layout?: "rowBetween" | "rowStart" }) {
  return (
    <Button
      variant="glass"
      fullWidth
      align="start"
      cursor="default"
      rounded="md"
      padding="md"
      transition="colors"
      layout={layout}
      {...props}
    />
  );
}
