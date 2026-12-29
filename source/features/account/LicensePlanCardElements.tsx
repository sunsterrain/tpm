import { Button } from "../../shared/ui/Button.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { GemIcon } from "../../shared/icons/GemIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function PlanSection(props: StackProps) {
  return (
    <Stack
      tone="whiteSoft"
      weight="semibold"
      layout="inline"
      align="center"
      justify="start"
      gap="2"
      wrapItems
      {...props}
    />
  );
}

export function LicensePlanCardFrame(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      layout="rowCenter"
      gap="1"
      transition="colors"
      scale="xs"
      padding="chip"
      cursor="default"
      className="bg-green-700 py-0.5 hover:bg-green-600"
      {...props}
    />
  );
}

export function UpgradeGemIcon(props: ComponentProps<typeof GemIcon>) {
  return <GemIcon className="w-3.5 h-3.5 inline text-green-500 -ms-1" {...props} />;
}

export function DataLostWarningRow(props: StackProps) {
  return (
    <CenteredRow
      textSize="xs"
      weight="semibold"
      className="bg-red-700"
      rounded="md"
      px="2"
      py="0.5"
      cursor="default"
      extraClassName="hover:bg-red-600 transition-colors"
      gap="1"
      truncate
      {...props}
    />
  );
}
