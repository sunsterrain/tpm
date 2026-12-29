import { Button, type ButtonProps } from "./Button.tsx";
import { joinClassNames } from "../utils/joinClassNames.ts";

const PADDINGS = {
  icon: "p-1",
  iconLg: "p-1.5",
  iconMd: "p-2",
};

type IconButtonProps = Omit<ButtonProps, "padding"> & {
  padding?: keyof typeof PADDINGS;
};

// A button that holds only an icon.
// Every other prop goes to Button.
export function IconButton({ padding = "iconMd", className, ...props }: IconButtonProps) {
  return <Button {...props} className={joinClassNames(PADDINGS[padding], className)} />;
}
