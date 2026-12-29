import { SecretInput } from "../../../shared/ui/SecretInput.tsx";
import type { ComponentProps } from "react";

export function ConnectionSecretInput(
  props: WithDefaults<ComponentProps<typeof SecretInput>, "className">,
) {
  return (
    <SecretInput
      className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
      {...props}
    />
  );
}
