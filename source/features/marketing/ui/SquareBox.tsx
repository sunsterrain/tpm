import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

const SIZE_CLASSES = { small: "w-[20px]", large: "w-[40px]" };

export function SquareBox({
  size = "small",
  className,
  ...props
}: Omit<ComponentProps<"div">, "size"> & { size?: "large" | "small" }) {
  return (
    <div className={joinClassNames(`${SIZE_CLASSES[size]} aspect-square`, className)} {...props} />
  );
}
