import type { ComponentProps } from "react";

export function LicenseKeyDisplay({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`text-center text-lg font-bold p-2 rounded-md dark:bg-gray-700 ${className ?? ""}`}
      {...props}
    />
  );
}
