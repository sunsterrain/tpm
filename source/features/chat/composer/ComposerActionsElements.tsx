import { GrowingLabelRow } from "../../../shared/ui/layout/GrowingLabelRow.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { Row } from "../../../shared/ui/Row.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function OpenAiAgentsSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="start"
      gap="1"
      fullWidth
      overflow="xAuto"
      pe="6"
      className="md:w-fit flex-nowrap no-scrollbar sm:pe-0"
      {...props}
    />
  );
}

export function ComposerAlertDot(props: TextProps) {
  return (
    <Text
      box="2"
      rounded="full"
      position="absolute"
      inlineBlock
      fill="orange"
      className="bottom-[0.9px] -end-[0.8px]"
      {...props}
    />
  );
}

export function ComposerActionsRow({
  inert,
  ...props
}: Omit<ComponentProps<typeof Row>, "inert"> & { inert: boolean }) {
  return (
    <GrowingLabelRow
      inert={inert}
      className={inert ? "opacity-50 grayscale" : "scroll-indicator-gradient"}
      {...props}
    />
  );
}
