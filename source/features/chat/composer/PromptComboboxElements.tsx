import { Box } from "../../../shared/ui/Box.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function PromptOptionRow(props: ComponentProps<typeof Row>) {
  return <Row padding="2" truncate justify="start" textAlign="start" gap="2" {...props} />;
}

export function PromptPreviewCard(props: StackProps) {
  return (
    <Box padding="1" opacity="full" className="group-hover:opacity-100 sm:opacity-0" {...props} />
  );
}

export function PromptLibraryComboboxPreviewButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      layout="inlineCenter"
      gap="1.5"
      transition="colors"
      scale="xs"
      align="center"
      antialiased
      outlineOffset
      {...props}
    />
  );
}
