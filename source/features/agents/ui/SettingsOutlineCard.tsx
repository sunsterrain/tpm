import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SettingsOutlineCard(props: StackProps) {
  return (
    <Stack
      rounded="2xl"
      bordered
      line="slateLight"
      padding="4"
      extraClassName="dark:border-slate-700"
      paddingSm="5"
      {...props}
    />
  );
}
