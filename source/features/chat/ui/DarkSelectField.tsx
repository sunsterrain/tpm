import { SelectField } from "../../../shared/ui/SelectField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function DarkSelectField({ className, ...props }: FieldProps) {
  return (
    <SelectField
      variant="dark"
      layout="flat"
      className={joinClassNames("rounded-xl py-2 text-base ps-4 pe-2 leading-normal", className)}
      {...props}
    />
  );
}
