import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Label } from "@headlessui/react";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function MfaMethodRadio(props: TextProps) {
  return <InlineRow noShrink rounded="full" mt="0.5" box="5" border justify="center" {...props} />;
}

export function MfaMethodLabel(props: ComponentProps<typeof Label>) {
  return (
    <Label className="block cursor-pointer font-medium text-slate-900 dark:text-white" {...props} />
  );
}
