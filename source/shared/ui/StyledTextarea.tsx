import { joinClassNames } from "../utils/joinClassNames.ts";
import type { ComponentProps } from "react";

type StyledTextareaProps = Omit<ComponentProps<"textarea">, "className" | "onChange" | "value"> & {
  className?: string;
  onChange?: (...args: any[]) => void;
  value?: any;
};

export function StyledTextarea({ className, ...rest }: StyledTextareaProps) {
  return (
    <textarea
      className={joinClassNames(
        "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl w-full",
        className,
      )}
      {...rest}
    />
  );
}
