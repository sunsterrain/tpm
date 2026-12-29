import type { ComponentProps } from "react";

const SIZE_CLASSES = { small: "w-[20px]", large: "w-[40px]" };

export function SquareBox({
  size = "small",
  ...props
}: Omit<ComponentProps<"div">, "size"> & { size?: "large" | "small" }) {
  return <div className={`${SIZE_CLASSES[size]} aspect-square`} {...props} />;
}
