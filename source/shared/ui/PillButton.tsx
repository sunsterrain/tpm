import { Button, type ButtonProps } from "./Button.tsx";
import { joinClassNames } from "../utils/joinClassNames.ts";

type PillButtonProps = Omit<ButtonProps, "variant" | "padding"> & {
  variant?: "menu" | "outline" | "card";
  padding?: "md" | "tight";
};

// A small fully rounded button.
// Every other prop goes to Button.
export function PillButton({ variant = "outline", padding = "tight", ...props }: PillButtonProps) {
  return (
    <Button
      variant={variant}
      {...props}
      className={joinClassNames(
        "rounded-full text-sm font-semibold",
        padding === "md" ? "px-4 py-2" : "px-2.5 py-1",
        props.className,
      )}
    />
  );
}
