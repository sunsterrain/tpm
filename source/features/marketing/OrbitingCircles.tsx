import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Children, type ComponentProps, type ReactNode } from "react";

type OrbitingCirclesProps = Omit<
  ComponentProps<"div">,
  | "className"
  | "children"
  | "reverse"
  | "duration"
  | "radius"
  | "path"
  | "iconSize"
  | "speed"
  | "orbitClassName"
> & {
  className?: string;
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  radius: number;
  path?: boolean;
  iconSize?: number;
  speed?: number;
  /** The circle's width (twice the radius, written out so Tailwind finds it) and its colour. */
  orbitClassName: string;
};

export function OrbitingCircles({
  className,
  children,
  reverse = false,
  duration = 20,
  radius,
  path = true,
  iconSize = 30,
  speed = 1,
  orbitClassName,
  ...rest
}: OrbitingCirclesProps) {
  const orbitSeconds = duration / speed;
  return (
    <>
      <div
        className={joinClassNames(
          "absolute rounded-full mx-auto border aspect-square z-10 inset-x-0 border-dashed self-center",
          orbitClassName,
        )}
      />
      {Children.map(children, (child, index) => {
        const angle = (360 / Children.count(children)) * index;
        return (
          <div
            style={{
              "--duration": `${orbitSeconds}s`,
              "--radius": `${radius}px`,
              "--angle": `${angle}deg`,
              "--icon-size": `${iconSize}px`,
              animation: `orbit var(--duration) linear infinite ${reverse ? "reverse" : ""}`,
            }}
            className={joinClassNames(
              "z-20 absolute flex items-center justify-center rounded-full w-[var(--icon-size)] h-[var(--icon-size)]",
              className,
            )}
            {...rest}
          >
            {child}
          </div>
        );
      })}
    </>
  );
}
