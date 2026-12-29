import type { ElementType, Ref } from "react";
import { ordered, type ElementAttributes, type WithLooks } from "./ordered.ts";
import { THEMED_BUTTON_LOOKS } from "./themedButtonLooks.ts";
import { joinClassNames } from "../utils/joinClassNames.ts";
import { withIconContent, type IconContentProps } from "./withIconContent.tsx";
import { forwardRef } from "react";

export type ThemedButtonProps = Omit<
  WithLooks<typeof THEMED_BUTTON_LOOKS, ElementAttributes>,
  "size"
> &
  IconContentProps & { theme?: string; size?: string; variant?: string; as?: ElementType };

const ThemedButtonWithRef = forwardRef(function (
  { theme = "blue", size = "default", as: Element = "button", ...props }: ThemedButtonProps,
  ref: Ref<any>,
) {
  const { className, rest } = ordered(props, THEMED_BUTTON_LOOKS);
  const themeClasses: Record<string, string> = {
    transparent:
      "text-black/80 hover:text-black hover:bg-slate-200 dark:hover:bg-slate-700 focus-visible:outline-slate-900 dark:focus-visible:outline-white dark:text-white/80 dark:hover:text-white disabled:bg-transparent dark:disabled:bg-transparent",
    blue: "text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 focus-visible:outline-blue-600 dark:disabled:bg-neutral-700",
    red: "text-white bg-red-600 hover:bg-red-600/80 active:bg-red-600/75 focus-visible:outline-red-600 dark:disabled:bg-neutral-700",
    green:
      "text-white bg-green-600 hover:bg-green-600/80 active:bg-green-600/75 focus-visible:outline-green-600 dark:disabled:bg-neutral-700",
    slate:
      "text-white bg-slate-900 hover:bg-slate-900/80 active:bg-slate-900/75 focus-visible:outline-slate-900 dark:focus-visible:outline-white dark:bg-white dark:text-slate-800 dark:hover:bg-slate-200/80 dark:active:bg-slate-200/75 dark:disabled:bg-neutral-700",
    white:
      "focus-visible:outline-white bg-white text-slate-800 hover:bg-slate-200 active:bg-slate-300 disabled:bg-neutral-700",
    "light-slate":
      "dark:bg-white/10 dark:hover:bg-white/20 dark:active:bg-white/25 dark:text-white text-slate-900 bg-slate-900/10 hover:bg-slate-900/20 active:bg-slate-900/25",
    outline:
      "border dark:border-white/25 hover:bg-slate-900/5 active:bg-slate-900/10 dark:hover:bg-white/5 dark:active:bg-white/10 focus-visible:outline-slate-900 dark:focus-visible:outline-white dark:disabled:bg-neutral-700",
  };
  const parameters: Record<string, string> = {
    default: "h-10 px-4 rounded-xl text-sm sm:text-base leading-normal",
    compact: "h-9 px-3.5 rounded-lg text-sm",
  };
  return (
    <Element
      ref={ref}
      className={joinClassNames(
        className,
        themeClasses[theme] ? themeClasses[theme] : themeClasses.blue,
        parameters[size] ? parameters[size] : parameters.default,
        "antialiased justify-center items-center gap-1.5 inline-flex text-center font-semibold disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors",
      )}
      type="button"
      {...withIconContent(rest)}
    />
  );
});

export const ThemedButton = ThemedButtonWithRef;
