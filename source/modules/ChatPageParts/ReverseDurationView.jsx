import * as ReactJsxRuntime from "react/jsx-runtime";
import "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import * as React from "react";
export function ReverseDurationView({
  className,
  children,
  reverse = false,
  duration = 20,
  radius = 160,
  path: path2 = true,
  iconSize = 30,
  speed = 1,
  orbitClassName = "border-slate-300",
  ...d
}) {
  let c = duration / speed,
    u = `w-[${2 * radius}px]`;
  return (
    <ReactJsxRuntime.Fragment>
      <div
        className={joinClassNames(
          u,
          orbitClassName,
          "z-10 rounded-full border border-dashed absolute self-center mx-auto inset-x-0 aspect-square",
        )}
      />
      {React.Children.map(children, (a, i) => {
        let l = (360 / React.Children.count(children)) * i;
        return (
          <div
            style={{
              "--duration": `${c}s`,
              "--radius": `${radius}px`,
              "--angle": `${l}deg`,
              "--icon-size": `${iconSize}px`,
              animation: `orbit var(--duration) linear infinite ${reverse ? "reverse" : ""}`,
            }}
            className={joinClassNames(
              "z-20 absolute flex items-center justify-center rounded-full",
              "w-[var(--icon-size)] h-[var(--icon-size)]",
              className,
            )}
            {...d}
          >
            {a}
          </div>
        );
      })}
    </ReactJsxRuntime.Fragment>
  );
}
