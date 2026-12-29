import type { ComponentProps } from "react";

type SubmitButtonRowProps = Omit<ComponentProps<"div">, "fullWidth"> & {
  fullWidth: boolean;
};

/** Cancel and submit buttons under a form: side by side on wide screens, or stacked `fullWidth`. */
export function SubmitButtonRow({ fullWidth, ...props }: SubmitButtonRowProps) {
  return (
    <div
      className={`flex gap-2 mt-2 ${fullWidth ? "flex-col" : "flex-col-reverse sm:flex-row sm:justify-end"}`}
      {...props}
    />
  );
}
