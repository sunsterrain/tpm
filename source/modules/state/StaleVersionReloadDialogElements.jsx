import { Description } from "@headlessui/react";
import { Stack } from "../components/ui/Stack.jsx";

export function UpdateRequiredSection(props) {
  return (
    <Stack
      mb="5"
      space="0.5"
      textAlign="center"
      className="outline-none"
      {...props}
    />
  );
}

export function StaleVersionText(props) {
  return (
    <Description
      className="space-y-2 text-sm font-normal text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}
