import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ReferralPopupDialog(props: StackProps) {
  return (
    <Box
      toast="slideUp"
      tone="strong"
      line="slateGlass"
      fill="page"
      position="fixed"
      rounded="2xl"
      bordered
      layer="100"
      shadow="2xl"
      maxWidth="md"
      duration="300"
      {...props}
    />
  );
}

export function ReferralDialogHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      level={3}
      scale="base"
      weight="bold"
      tracking="tight"
      tone="strong"
      extraClassName="leading-tight"
      {...props}
    />
  );
}

export function ReferralPopupSnoozeButton(props: ButtonProps) {
  return (
    <Button
      tone="faint"
      hoverTone="body"
      rounded="md"
      transition="colors"
      padding="icon"
      outlineColor="blue"
      className="-me-1 -mt-1 hover:bg-slate-100 dark:hover:bg-white/10"
      {...props}
    />
  );
}

export function ReferralDialogDescription(props: TextProps) {
  return <Paragraph tone="bodyLight" scale="xs" mt="1" className="sm:text-sm" {...props} />;
}

export function ReferralPopupLink(props: FieldProps) {
  return (
    <Field
      layout="filled"
      fill="slate"
      tone="strong"
      rounded="lg"
      fullWidth
      ps="3"
      h="10"
      mono
      scaleSm="sm"
      className="text-xs pe-20 truncate"
      {...props}
    />
  );
}

export function ReferralPopupCopyLink(props: ButtonProps) {
  return (
    <Button
      hoverFill="suffix"
      layout="inlineCenter"
      tone="heading"
      rounded="md"
      transition="colors"
      position="absolute"
      outlineColor="blue"
      px="2.5"
      className="end-1 top-1 bottom-1"
      {...props}
    />
  );
}

export function ReferralEarnedRow(props: ComponentProps<typeof SplitRow>) {
  return <SplitRow mt="3" pt="3" borderTop line="slateGlass" textSize="xs" {...props} />;
}

export function ReferralPopupDismissButton(props: ButtonProps) {
  return (
    <Button
      tone="soft"
      hoverTone="body"
      weight="medium"
      transition="colors"
      outlineColor="blue"
      {...props}
    />
  );
}
