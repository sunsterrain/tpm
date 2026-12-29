import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";

type JsonEditorTextProps = Omit<FieldProps, "hasChanges" | "value"> & {
  hasChanges: boolean;
  value?: any;
};

export function JsonEditorText({ hasChanges, ...props }: JsonEditorTextProps) {
  return (
    <TextAreaField
      padding="rowTight"
      rounded="md"
      layout="none"
      fullWidth
      fill="zincDark"
      lifted
      bordered
      scaleSm="sm"
      disabledTone="gray"
      className={
        hasChanges
          ? "border-orange-500 dark:border-orange-900/20 focus:ring-orange-500 focus:border-orange-500 "
          : "border-gray-300 dark:border-white/20 focus:ring-blue-500 focus:border-blue-500 "
      }
      {...props}
    />
  );
}
