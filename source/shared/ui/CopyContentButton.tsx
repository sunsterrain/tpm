import { tooltip } from "./tooltip.ts";
import { CopyIcon } from "../icons/CopyIcon.tsx";
import { useLingui } from "@lingui/react";
import { useState } from "react";

interface CopyContentButtonProps {
  content: string;
  className?: string;
  "data-element-id"?: string;
}

export function CopyContentButton({
  content,
  className,
  "data-element-id": elementID = "copy-content-button",
}: CopyContentButtonProps) {
  const { _: translate } = useLingui();
  const [isCopied, setIsCopied] = useState(false);
  const copyLabel = translate(
    isCopied
      ? {
          id: "Copied!",
        }
      : {
          id: "Copy",
        },
  );
  return (
    <button
      data-element-id={elementID}
      onClick={() => {
        navigator.clipboard.writeText(content);
        setIsCopied(true);
        setTimeout(() => {
          setIsCopied(false);
        }, 2000);
      }}
      type="button"
      className={
        className ||
        "justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors p-2 rounded-lg dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500"
      }
      aria-label={copyLabel}
      {...tooltip(copyLabel)}
    >
      <CopyIcon className="w-4 h-4" />
    </button>
  );
}
