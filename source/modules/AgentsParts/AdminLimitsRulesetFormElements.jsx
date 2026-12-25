import { DialogTitleText } from "../components/ui/DialogTitleText.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function AdminLimitsRulesetFormSection(props) {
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

export function RulesetFormTitle(props) {
  return (
    <DialogTitleText
      tone="strong"
      scale="xl2"
      weight="semibold"
      layout="center"
      {...props}
    />
  );
}
