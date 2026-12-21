import { cx } from "./cx.js";
const VARIANT = {
  danger: "dark:text-red-400 hover:underline text-red-600",
  hoverUnderline: "hover:underline",
  link: "hover:underline text-blue-500",
  linkAuto: "dark:text-blue-500 hover:underline text-blue-600",
  linkPlain: "hover:underline text-blue-600",
  linkSoft: "dark:text-blue-400 hover:underline text-blue-600",
  underline: "underline",
};
const ROUNDED = {
  md: "rounded-md",
};
const WEIGHT = {
  medium: "font-medium",
  semibold: "font-semibold",
};
const GAP = {
  2: "gap-2",
};
export function TextLink({
  variant,
  rounded,
  weight,
  gap,
  className,
  ...props
}) {
  return (
    <a
      className={cx(
        VARIANT[variant],
        ROUNDED[rounded],
        WEIGHT[weight],
        GAP[gap],
        className,
      )}
      {...props}
    />
  );
}
