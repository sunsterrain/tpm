import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Children } from "react";
import { Box } from "../../shared/ui/Box.tsx";
import type { ComponentProps, ReactNode } from "react";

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
  radius?: number;
  path?: boolean;
  iconSize?: number;
  speed?: number;
  orbitClassName?: string;
};

export function OrbitingCircles({
  className,
  children,
  reverse = false,
  duration = 20,
  radius = 160,
  path = true,
  iconSize = 30,
  speed = 1,
  orbitClassName = "border-slate-300",
  ...rest
}: OrbitingCirclesProps) {
  const orbitSeconds = duration / speed;
  const orbitWidthClass = `w-[${2 * radius}px]`;
  return (
    <>
      <Box
        position="absolute"
        rounded="full"
        mx="auto"
        bordered
        squareAspect
        layer="10"
        insetTo="sides"
        dashed
        alignSelf="center"
        className={joinClassNames(orbitWidthClass, orbitClassName)}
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
              "z-20 absolute flex items-center justify-center rounded-full",
              "w-[var(--icon-size)] h-[var(--icon-size)]",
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
