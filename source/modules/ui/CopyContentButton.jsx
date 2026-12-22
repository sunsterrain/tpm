import { CopyIcon } from "../icons/CopyIcon.jsx";
import { useLingui } from "@lingui/react";
import { useState } from "react";
export function CopyContentButton({
  content,
  className,
  "data-element-id": value = "copy-content-button",
}) {
  const { _ } = useLingui();
  const [flag, setFlag] = useState(false);
  const value2 = _(
    flag
      ? {
          id: "PiH3UR" /* Copied! */,
        }
      : {
          id: "he3ygx" /* Copy */,
        },
  );
  return (
    <button
      data-element-id={value}
      onClick={() => {
        navigator.clipboard.writeText(content);
        setFlag(true);
        setTimeout(() => {
          setFlag(false);
        }, 2e3);
      }}
      type="button"
      className={
        className ||
        "justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors p-2 rounded-lg dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500"
      }
      aria-label={value2}
      data-tooltip-id="global"
      data-tooltip-content={value2}
    >
      <CopyIcon className="w-4 h-4" />
    </button>
  );
}
