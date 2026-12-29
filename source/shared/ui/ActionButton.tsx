import { Button, type ButtonProps } from "./Button.tsx";
import { joinClassNames } from "../utils/joinClassNames.ts";

const TEXT_SIZES = {
  base: "text-base",
  sm: "text-sm",
  xs: "text-xs",
};

const PADDINGS = {
  mini: "px-2 py-1",
  compact: "px-3 py-1.5",
  cozy: "px-3 py-2",
  md: "px-4 py-2",
};

type ActionButtonProps = Omit<ButtonProps, "variant" | "scale" | "padding"> & {
  variant?: "danger" | "primaryFlat" | "success" | "field" | "primary";
  scale?: keyof typeof TEXT_SIZES;
  padding?: keyof typeof PADDINGS;
};

// The standard form and dialog button; `variant` picks primary, danger, success or the neutral `field`.
// Every other prop goes to Button.
export function ActionButton({
  variant = "primary",
  scale = "sm",
  padding = "md",
  className,
  ...props
}: ActionButtonProps) {
  return (
    <Button
      variant={variant}
      {...props}
      className={joinClassNames(
        "focus:outline-none focus:ring-2 focus:ring-offset-2 inline-flex items-center rounded-md font-medium",
        TEXT_SIZES[scale],
        PADDINGS[padding],
        className,
      )}
    />
  );
}
