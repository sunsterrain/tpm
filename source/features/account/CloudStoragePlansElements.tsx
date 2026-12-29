import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Label } from "../../shared/ui/Label.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function TypingMindCloudColumn(props: StackProps) {
  return (
    <Column
      align="center"
      justify="between"
      gap="4"
      position="relative"
      padding="4"
      rounded="2xl"
      fullHeight
      tone="white"
      className="bg-gradient-to-br from-blue-700 to-blue-600"
      {...props}
    />
  );
}

export function CloudStorageTitle(props: TextProps) {
  return (
    <Paragraph
      antialiased
      scale="xl"
      weight="semibold"
      tracking="tight"
      layout="rowStart"
      gap="2"
      {...props}
    />
  );
}

export function CloudStoragePlanItem(props: StackProps) {
  return (
    <Label
      layout="column"
      gap="4"
      position="relative"
      padding="4"
      rounded="xl"
      bordered
      {...props}
    />
  );
}

export function RecommendedText(props: TextProps) {
  return (
    <Text
      tone="white"
      fill="accent"
      px="2"
      py="0.5"
      rounded="md"
      position="absolute"
      extraClassName="-translate-x-1/2 left-1/2 -top-2.5"
      scale="xs"
      weight="medium"
      {...props}
    />
  );
}

export function PlanFeatureCheck(props: ComponentProps<typeof CheckIcon>) {
  return <CheckIcon className="w-4 h-4 text-white inline align-middle" {...props} />;
}

export function CloudStoragePlanCheckbox(props: ComponentProps<"input">) {
  return <input className="absolute top-0 start-0 w-full h-full opacity-0" {...props} />;
}

export function CurrentPlanCheck(props: ComponentProps<typeof CheckIcon>) {
  return (
    <CheckIcon
      className="dark:text-green-400 w-4 h-4 text-green-600 inline align-middle"
      {...props}
    />
  );
}

export function CloudStorageShowMoreButton(props: ComponentProps<typeof LinkButton>) {
  return <LinkButton variant="linkSoft" layout="rowCenter" gap="1" className="w-fit" {...props} />;
}

export function CloudStorageBuyButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      weight="medium"
      layout="inlineCenter"
      gap="2"
      transition="colors"
      scale="sm"
      padding="cozy"
      align="center"
      wrap="nowrap"
      position="relative"
      overflowHidden
      outlineOffset
      variant="blue"
      greyWhenDisabled="light"
      ms="auto"
      {...props}
    />
  );
}

export function StorageBalanceText(props: StackProps) {
  return <Box tone="danger" textSize="sm" textAlign="center" className="text-balance" {...props} />;
}

export function StoragePlanTerms(props: StackProps) {
  return (
    <Box
      textSize="xs"
      textAlign="start"
      tone="slateMuted"
      className="dark:text-slate-300"
      {...props}
    />
  );
}

export function StorageUpgradeDetails(props: ComponentProps<"details">) {
  return (
    <details
      className="no-marker group scroll-mt-20 gap-5 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl w-full"
      {...props}
    />
  );
}
