import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Switch } from "@headlessui/react";
import type { ComponentProps } from "react";

export function SearchOptionSwitch({
  on,
  ...props
}: Omit<ComponentProps<typeof Switch>, "on"> & { on: boolean }) {
  return (
    <Switch
      className={joinClassNames(
        on
          ? "bg-blue-600 border-transparent"
          : "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600",
        "focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 h-6 w-10 group cursor-pointer relative inline-flex items-center flex-shrink-0 rounded-full border transition-all duration-200 ease-in-out",
      )}
      {...props}
    />
  );
}
