import { ComboboxOption } from "@headlessui/react";
import { joinClassNames } from "../../utils/joinClassNames.ts";
import type { ComponentProps } from "react";

type ComboboxListOptionProps = Omit<
  ComponentProps<typeof ComboboxOption>,
  "padded" | "className"
> & {
  padded?: boolean;
};

/** One match in a searchable list, tinted while it has the focus. */
export function ComboboxListOption({ padded = false, ...props }: ComboboxListOptionProps) {
  return (
    <ComboboxOption
      as="div"
      className={({ focus }: { focus: boolean }) =>
        joinClassNames(
          padded && "p-2",
          "cursor-default select-none rounded-xl",
          focus && "bg-slate-900/10 transition-colors dark:bg-white/20",
        )
      }
      {...props}
    />
  );
}
