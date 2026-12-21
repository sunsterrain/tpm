import { CopyIcon } from "../icons/CopyIcon.jsx";
import "react/jsx-runtime";
import { useLingui } from "@lingui/react";
import * as React from "react";
export function CopyContentButton({
  content,
  className,
  "data-element-id": a = "copy-content-button",
}) {
  let { _: l } = useLingui(),
    [d, o] = React.useState(false),
    c = l(
      d
        ? {
            id: "PiH3UR",
          }
        : {
            id: "he3ygx",
          },
    );
  return (
    <button
      data-element-id={a}
      onClick={() => {
        navigator.clipboard.writeText(content);
        o(true);
        setTimeout(() => {
          o(false);
        }, 2e3);
      }}
      type="button"
      className={
        className ||
        "justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors p-2 rounded-lg dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500"
      }
      aria-label={c}
      data-tooltip-id="global"
      data-tooltip-content={c}
    >
      <CopyIcon className="w-4 h-4" />
    </button>
  );
}
