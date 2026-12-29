import type { ElementType } from "react";
import type { ElementAttributes } from "./elementAttributes.ts";
import { fieldClassNames, type FieldLooks } from "./fieldLooks.ts";

export type FieldProps = FieldLooks &
  Omit<ElementAttributes, keyof FieldLooks> & {
    as?: ElementType;
  };

export function Field({
  as: Element = "input",
  variant,
  scale,
  layout,
  className,
  ...props
}: FieldProps) {
  return <Element className={fieldClassNames({ variant, scale, layout, className })} {...props} />;
}
