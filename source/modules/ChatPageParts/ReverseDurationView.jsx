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
  ...rest
}) {
  let amount = duration / speed,
    text = `w-[${2 * radius}px]`;
  return (
    <ReactJsxRuntime.Fragment>
      <div
        className={joinClassNames(
          text,
          orbitClassName,
          "z-10 rounded-full border border-dashed absolute self-center mx-auto inset-x-0 aspect-square",
        )}
      />
      {React.Children.map(children, (value, value2) => {
        let amount2 = (360 / React.Children.count(children)) * value2;
        return (
          <div
            style={{
              "--duration": `${amount}s`,
              "--radius": `${radius}px`,
              "--angle": `${amount2}deg`,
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
            {value}
          </div>
        );
      })}
    </ReactJsxRuntime.Fragment>
  );
}
