import type { ComponentProps } from "react";

export function HeaderOfferText(props: ComponentProps<"span">) {
  return (
    <span
      className="flex flex-col relative leading-none text-start justify-center items-start"
      {...props}
    />
  );
}
