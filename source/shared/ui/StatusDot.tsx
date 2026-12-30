import type { ComponentProps } from "react";
import { joinClassNames } from "../utils/joinClassNames.ts";

// A small round status light. Its colour says what it means; pick a tone by meaning, not by colour.
const TONES = {
  idle: "bg-gray-400",
  success: "bg-green-500",
  connected: "bg-green-600 dark:bg-green-500 shrink-0",
  attention: "bg-orange-500 inline-block",
  warning: "bg-orange-500 shrink-0",
};

type StatusDotProps = Omit<ComponentProps<"span">, "tone" | "block"> & {
  tone: "success" | "idle" | "attention" | "warning" | "connected";
  block?: boolean;
};

// `block` is for a dot inside running text: an inline span without content has no size there.
export function StatusDot({ tone, block, className, ...props }: StatusDotProps) {
  return (
    <span
      className={joinClassNames(
        `${block ? "block " : ""}w-2 h-2 rounded-full ${TONES[tone]}`,
        className,
      )}
      {...props}
    />
  );
}
