import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Label } from "@headlessui/react";

export function MfaMethodRadio(props) {
  return (
    <InlineRow
      noShrink
      rounded="full"
      mt="0.5"
      box="5"
      border
      justify="center"
      {...props}
    />
  );
}

export function MfaMethodLabel(props) {
  return (
    <Label
      className="block cursor-pointer font-medium text-slate-900 dark:text-white"
      {...props}
    />
  );
}
