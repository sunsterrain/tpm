import { Button } from "./Button.tsx";
import type { ButtonProps } from "./Button.tsx";

type IconButtonProps = Omit<ButtonProps, "padding"> & {
  padding?: "icon" | "iconLg" | "iconMd";
};

// A button that holds only an icon.
// Every other prop goes to Button.
export function IconButton({ padding = "iconMd", ...props }: IconButtonProps) {
  return <Button padding={padding} {...props} />;
}
