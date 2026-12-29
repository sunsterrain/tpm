import classNames from "classnames";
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
      className={classNames(
        "group flex overflow-hidden p-2 marquee-container",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
        },
        className,
      )}
    >
      {Array(repeat)
        .fill(0)
        .map((item, index) => (
          <div
            className={classNames("flex shrink-0 justify-around marquee-content", {
              "marquee-horizontal": !vertical,
              "marquee-vertical": vertical,
              "hover-pause": pauseOnHover,
              "marquee-reverse": reverse,
            })}
            key={index}
          >
            {children}
          </div>
        ))}
    </div>
  );
}
