import { ComboboxButton } from "@headlessui/react";
import type { ComponentProps } from "react";

export function SelectorOpenButton(props: ComponentProps<typeof ComboboxButton>) {
  return (
    <ComboboxButton
      className="absolute end-2 top-1/2 transform -translate-y-1/2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500"
      {...props}
    />
  );
}
