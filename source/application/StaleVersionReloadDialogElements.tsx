import { Description } from "@headlessui/react";
import { Stack } from "../shared/ui/Stack.tsx";
import type { StackProps } from "../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function UpdateRequiredSection(props: StackProps) {
  return <Stack mb="5" space="0.5" textAlign="center" className="outline-none" {...props} />;
}

export function StaleVersionText(props: ComponentProps<typeof Description>) {
  return (
    <Description
      className="space-y-2 text-sm font-normal text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}
