import type { ComponentProps } from "react";

export function CouponButtonLabel({
  concealed,
  ...props
}: Omit<ComponentProps<"span">, "concealed"> & { concealed: boolean }) {
  return (
    <span
      className={concealed ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"}
      {...props}
    />
  );
}
