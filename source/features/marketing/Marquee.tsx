import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps, ReactNode } from "react";

type MarqueeProps = Omit<
  ComponentProps<"div">,
  "className" | "reverse" | "pauseOnHover" | "children" | "vertical" | "repeat"
> & {
  className: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: ReactNode;
  vertical?: boolean;
  repeat?: number;
};

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...rest
}: MarqueeProps) {
  return (
    <div
      {...rest}
      className={joinClassNames(
        "group flex overflow-hidden p-2 marquee-container",
        vertical ? "flex-col" : "flex-row",
        className,
      )}
    >
      {Array(repeat)
        .fill(0)
        .map((item, index) => (
          <div
            className={joinClassNames(
              "flex shrink-0 justify-around marquee-content",
              vertical ? "marquee-vertical" : "marquee-horizontal",
              pauseOnHover && "hover-pause",
              reverse && "marquee-reverse",
            )}
            key={index}
          >
            {children}
          </div>
        ))}
    </div>
  );
}
