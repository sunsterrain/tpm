import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Label } from "../components/ui/Label.jsx";
import { List } from "../components/ui/List.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function ReferralErrorBox(props) {
  return (
    <Box
      tone="danger"
      fill="red"
      rounded="xl"
      textSize="sm"
      px="4"
      py="3"
      bordered
      line="danger"
      className="dark:border-red-500/20"
      {...props}
    />
  );
}

export function YourUniqueLinkLabel(props) {
  return (
    <Label
      tone="soft"
      caps
      layout="block"
      textSize="xs"
      weight="semibold"
      mb="2"
      {...props}
    />
  );
}

export function SettingsReferralLink(props) {
  return (
    <Field
      layout="filled"
      fill="slate"
      tone="strong"
      rounded="xl"
      fullWidth
      text="sm"
      ps="4"
      h="12"
      hint="slateLight"
      mono
      className="dark:placeholder:text-slate-400 pe-28 grow truncate"
      {...props}
    />
  );
}

export function SettingsReferralCopyButton(props) {
  return (
    <Button
      hoverFill="suffix"
      layout="inlineCenter"
      tone="heading"
      rounded="lg"
      transition="colors"
      padding="narrow"
      position="absolute"
      outlineColor="blue"
      className="end-1.5 top-1.5 bottom-1.5"
      {...props}
    />
  );
}

export function RecentReferralList(props) {
  return (
    <List
      divide="glass"
      line="slateGlass"
      rounded="2xl"
      overflow="hidden"
      bordered
      {...props}
    />
  );
}

export function ReferralRewardText(props) {
  return (
    <Text
      tone="positive"
      layout="row"
      box="8"
      scale="xs"
      weight="bold"
      rounded="full"
      justify="center"
      shrinkNone
      className="bg-green-50 dark:bg-green-500/10"
      {...props}
    />
  );
}

export function ReferralDate(props) {
  return <Text scale="xs" tone="soft" ms="2" shrinkNone {...props} />;
}

export function NoReferralsSection(props) {
  return (
    <Stack
      rounded="2xl"
      bordered
      dashed
      className="border-slate-300 dark:border-white/10"
      px="6"
      py="8"
      textAlign="center"
      {...props}
    />
  );
}

export function ReferralEmptyIcon(props) {
  return (
    <Stack
      tone="faint"
      fill="slateSoft"
      box="10"
      layout="row"
      align="center"
      justify="center"
      rounded="xl"
      mb="3"
      mx="auto"
      {...props}
    />
  );
}

export function NoReferralsText(props) {
  return (
    <Paragraph
      tone="bodyLight"
      scale="sm"
      maxWidth="sm"
      className="mx-auto"
      {...props}
    />
  );
}

export function TermsSection(props) {
  return <Stack mt="6" pt="4" borderTop line="slateGlass" {...props} />;
}

export function ReferralRuleList(props) {
  return (
    <List
      tone="soft"
      space="1.5"
      textSize="xs"
      ps="5"
      marker="disc"
      {...props}
    />
  );
}
