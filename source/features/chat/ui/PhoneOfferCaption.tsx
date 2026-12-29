import type { ComponentProps } from "react";

export function PhoneOfferCaption({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`text-white/85 text-[10px] font-semibold mt-0.5 sm:hidden uppercase ${className ?? ""}`}
      {...props}
    />
  );
}
