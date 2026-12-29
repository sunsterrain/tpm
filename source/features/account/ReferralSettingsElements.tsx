import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Label } from "../../shared/ui/Label.tsx";
import { List } from "../../shared/ui/List.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function ReferralErrorBox(props: StackProps) {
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

export function YourUniqueLinkLabel(props: StackProps) {
  return (
    <Label tone="soft" caps layout="block" textSize="xs" weight="semibold" mb="2" {...props} />
  );
}

export function SettingsReferralLink(props: FieldProps) {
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

export function SettingsReferralCopyButton(props: ButtonProps) {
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

export function RecentReferralList(props: StackProps) {
  return (
    <List divide="glass" line="slateGlass" rounded="2xl" overflow="hidden" bordered {...props} />
  );
}

export function ReferralRewardText(props: TextProps) {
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

export function ReferralDate(props: TextProps) {
  return <Text scale="xs" tone="soft" ms="2" shrinkNone {...props} />;
}

export function NoReferralsSection(props: StackProps) {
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

export function ReferralEmptyIcon(props: StackProps) {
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

export function NoReferralsText(props: TextProps) {
  return <Paragraph tone="bodyLight" scale="sm" maxWidth="sm" className="mx-auto" {...props} />;
}

export function TermsSection(props: StackProps) {
  return <Stack mt="6" pt="4" borderTop line="slateGlass" {...props} />;
}

export function ReferralRuleList(props: StackProps) {
  return <List tone="soft" space="1.5" textSize="xs" ps="5" marker="disc" {...props} />;
}
