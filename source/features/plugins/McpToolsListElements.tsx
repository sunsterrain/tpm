import { Button } from "../../shared/ui/Button.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function McpToolsItem(props: ComponentProps<typeof Row>) {
  return (
    <Row
      grow
      minZero
      align="start"
      gap="2"
      fill="mist"
      padding="3"
      rounded="xl"
      overflow="hidden"
      {...props}
    />
  );
}

export function ReadOnlyText(props: TextProps) {
  return (
    <Text
      scale="xs"
      px="2"
      py="0.5"
      className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
      rounded="md"
      {...props}
    />
  );
}

export function DestructiveText(props: TextProps) {
  return (
    <Text
      scale="xs"
      px="2"
      py="0.5"
      tone="dangerSoft"
      className="bg-red-100 dark:bg-red-900"
      rounded="md"
      {...props}
    />
  );
}

export function McpToolsItemShowMoreButton(props: ButtonProps) {
  return (
    <Button
      variant="linkHover"
      edges="bottomEnd"
      scale="xs"
      position="absolute"
      focusOutline="none"
      fill="grayFaint"
      ps="1"
      underlineOnHover
      focusRingColor="blue"
      className="dark:hover:text-blue-300 dark:bg-gray-800 focus:ring-2 focus:ring-offset-1 [box-shadow:-4px_0_4px_4px_rgba(249,250,251,1)] dark:[box-shadow:-4px_0_4px_4px_rgba(31,41,55,1)]"
      {...props}
    />
  );
}

export function McpToolsItemShowLessButton(props: ButtonProps) {
  return (
    <Button
      variant="linkHover"
      scale="xs"
      focusOutline="none"
      underlineOnHover
      focusRingColor="blue"
      className="dark:hover:text-blue-300 mt-1 focus:ring-2 focus:ring-offset-1"
      {...props}
    />
  );
}
