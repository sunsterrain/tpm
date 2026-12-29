import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import type { ComponentProps } from "react";

export function PasskeyNameInput(props: Omit<ComponentProps<"input">, "value"> & { value?: any }) {
  return (
    <StyledTextInput
      className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full text-base"
      {...props}
    />
  );
}
