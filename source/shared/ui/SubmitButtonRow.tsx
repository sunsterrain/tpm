import { Row } from "./Row.tsx";
import type { ComponentProps } from "react";

type SubmitButtonRowProps = Omit<ComponentProps<typeof Row>, "fullWidth"> & {
  fullWidth: boolean;
};

/** Cancel and submit buttons under a form: side by side on wide screens, or stacked `fullWidth`. */
export function SubmitButtonRow({ fullWidth, ...props }: SubmitButtonRowProps) {
  return (
    <Row
      gap="2"
      mt="2"
      align="none"
      className={fullWidth ? "flex-col" : "flex-col-reverse sm:flex-row sm:justify-end"}
      {...props}
    />
  );
}
