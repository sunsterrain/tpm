import { AlertCircleIcon } from "../../../shared/icons/AlertCircleIcon.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ClosePanelRow(props: ComponentProps<typeof Row>) {
  return <Row noShrink gap="2" px="4" pt="2" {...props} />;
}

export function ChatInfoCloseButton(props: ButtonProps) {
  return (
    <Button rounded="lg" layout="rowCenter" box="9" noShrink hoverFill="glassSoft" {...props} />
  );
}

export function InfoCountBullet(props: StackProps) {
  return <CenteredRow rounded="full" padding="1" box="4" className="bg-slate-300" {...props} />;
}

export function InfoHintIcon(props: ComponentProps<typeof AlertCircleIcon>) {
  return <AlertCircleIcon className="sm:inline-block hidden w-3.5 h-3.5 shrink-0" {...props} />;
}

export function ChatFileCount(props: TextProps) {
  return <Text grow minZero flex className="flex-wrap items-baseline" gap="1" {...props} />;
}

export function DisplaySettingsTitle(props: ComponentProps<"h1">) {
  return (
    <h1
      className="leading-6 w-full text-base font-semibold flex items-center justify-between gap-2"
      {...props}
    />
  );
}
