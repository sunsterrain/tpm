import { DialogTitleText } from "../../shared/ui/DialogTitleText.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { DialogTitleTextProps } from "../../shared/ui/DialogTitleText.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function AdminLimitsRulesetFormSection(props: StackProps) {
  return (
    <Stack
      space="6"
      padding="4"
      rounded="xl"
      bordered
      antialiased
      line="slateLight"
      fill="white"
      {...props}
    />
  );
}

export function RulesetFormTitle(props: DialogTitleTextProps) {
  return <DialogTitleText tone="strong" scale="xl2" weight="semibold" layout="center" {...props} />;
}
