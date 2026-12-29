import { Button } from "../../../shared/ui/Button.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function MessageActionsRow(props: ComponentProps<typeof Row>) {
  return <Row textAlign="center" fullWidth justify="end" gap="1" {...props} />;
}

export function ItemDataElementIdItemIdButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      weight="semibold"
      layout="inlineCenter"
      transition="all"
      scale="xs"
      wrap="nowrap"
      noShrink
      group
      h="9"
      {...props}
    />
  );
}

export function MessageActionIconSlot(props: TextProps) {
  return (
    <Text
      layout="row"
      w="9"
      justify="center"
      squareAspect
      className="@[640px]/chat-composer:hidden"
      {...props}
    />
  );
}

export function MessageActionIcon(props: TextProps) {
  return (
    <Text
      hidden
      ps="2.5"
      w="auto"
      justify="center"
      alignItems="center"
      className="pe-3.5 aspect-auto @[640px]/chat-composer:flex"
      {...props}
    />
  );
}

export function MessageActionLabel(props: TextProps) {
  return (
    <Text
      inlineBlock
      antialiased
      ms="1.5"
      layout="center"
      scale="sm"
      weight="semibold"
      extraClassName="leading-5"
      {...props}
    />
  );
}
