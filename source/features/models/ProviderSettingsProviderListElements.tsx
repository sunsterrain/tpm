import { Button } from "../../shared/ui/Button.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ProviderSettingsProviderListFrame(props: StackProps) {
  return (
    <Stack
      layout="row"
      gap="2"
      gapLg="1"
      pb="2"
      overflow="xAuto"
      scrollbar
      className="flex-row lg:h-full lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:pb-0"
      {...props}
    />
  );
}

export function ProviderEnabledDot(props: ComponentProps<"span">) {
  return (
    <span
      className="block w-2 h-2 bg-green-600 dark:bg-green-500 rounded-full shrink-0"
      {...props}
    />
  );
}

export function ProviderDisabledDot(props: ComponentProps<"span">) {
  return (
    <span className="block w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full shrink-0" {...props} />
  );
}

export function ProviderSettingsProviderConfigButton(props: ButtonProps) {
  return (
    <Button
      h="9"
      box="square"
      layout="rowCenter"
      rounded="lg"
      extraClassName="hover:bg-slate-900/10 dark:hover:bg-white/10"
      transition="colors"
      {...props}
    />
  );
}
