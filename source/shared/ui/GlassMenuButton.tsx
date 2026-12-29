import { Button, type ButtonProps } from "./Button.tsx";
import { joinClassNames } from "../utils/joinClassNames.ts";

// A full-width translucent entry on a dark menu.
// Every other prop goes to Button.
export function GlassMenuButton({
  layout = "rowStart",
  ...props
}: Omit<ButtonProps, "layout"> & { layout?: "rowBetween" | "rowStart" }) {
  return (
    <Button
      variant="glass"
      {...props}
      className={joinClassNames(
        "w-full text-start cursor-default rounded-md px-4 py-2 transition-colors flex items-center",
        layout === "rowBetween" ? "justify-between" : "justify-start",
        props.className,
      )}
    />
  );
}
