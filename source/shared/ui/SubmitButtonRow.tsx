import type { ComponentProps } from "react";
import { joinClassNames } from "../utils/joinClassNames.ts";

type SubmitButtonRowProps = Omit<ComponentProps<"div">, "fullWidth"> & {
  fullWidth: boolean;
};

/** Cancel and submit buttons under a form: side by side on wide screens, or stacked `fullWidth`. */
export function SubmitButtonRow({ fullWidth, className, ...props }: SubmitButtonRowProps) {
  return (
    <div
      className={joinClassNames(
        `flex gap-2 mt-2 ${fullWidth ? "flex-col" : "flex-col-reverse sm:flex-row sm:justify-end"}`,
        className,
      )}
      {...props}
    />
  );
}
