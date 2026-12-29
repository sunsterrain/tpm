import type { ComponentProps } from "react";

export function BottomBannerImage(props: ComponentProps<"img">) {
  return (
    <img className="w-full overflow-hidden h-36 inset-x-0 absolute z-10 bottom-0" {...props} />
  );
}
