import { Box } from "../../../shared/ui/Box.jsx";
import { IconButton } from "../../../shared/ui/IconButton.jsx";
import { Row } from "../../../shared/ui/Row.jsx";

export function PromptOptionRow(props) {
  return (
    <Row
      padding="2"
      truncate
      justify="start"
      textAlign="start"
      gap="2"
      {...props}
    />
  );
}

export function PromptPreviewCard(props) {
  return (
    <Box
      padding="1"
      opacity="full"
      className="group-hover:opacity-100 sm:opacity-0"
      {...props}
    />
  );
}

export function PromptLibraryComboboxPreviewButton(props) {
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
