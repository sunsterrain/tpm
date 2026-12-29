import { SummaryLine } from "../shared/ui/SummaryLine.tsx";
import { TextAreaField } from "../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../shared/ui/Field.tsx";
import type { TextProps } from "../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function AppCrashRecoveryOptionsPanelDetails(props: ComponentProps<"details">) {
  return (
    <details
      className="space-y-8 text-center p-4 rounded-md border border-gray-200 my-4"
      {...props}
    />
  );
}

export function AppCrashRecoveryOptionsToggle(props: TextProps) {
  return (
    <SummaryLine scale="lg" weight="semibold" my="4" cursor="pointer" underlineOnHover {...props} />
  );
}

export function AppCrashDataDumpText(props: FieldProps) {
  return (
    <TextAreaField
      rounded="md"
      fullWidth
      bordered
      p="2"
      className="h-64 border-gray-200"
      {...props}
    />
  );
}
