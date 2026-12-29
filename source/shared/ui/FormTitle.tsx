import type { ComponentProps } from "react";
import { joinClassNames } from "../utils/joinClassNames.ts";

type FormTitleProps = ComponentProps<"label"> & { as?: "span" | "div" | "h3" };

// The title of a group of form fields, one size up from FormLabel.
export function FormTitle({ as = "h3", className, ...props }: FormTitleProps) {
  const Tag = as as "label";
  return (
    <Tag
      className={joinClassNames(
        "block text-base font-semibold text-slate-900 dark:text-white",
        className,
      )}
      {...props}
    />
  );
}
