import { Box } from "../../shared/ui/Box.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { TextAreaField } from "../../shared/ui/TextAreaField.jsx";

export function McpConnectionFields(props) {
  return <Stack space="4" fullWidth maxWidth="xl" mx="auto" {...props} />;
}

export function McpFormHeading(props) {
  return (
    <Heading
      level={3}
      scale="lg"
      weight="semibold"
      tone="grayStrongSoft"
      mb="4"
      {...props}
    />
  );
}

export function McpFormError(props) {
  return (
    <Paragraph
      tone="dangerInk"
      fill="redSoft"
      line="redSoft"
      scale="sm"
      rounded="base"
      px="4"
      py="3"
      border
      {...props}
    />
  );
}

export function McpIconPreview(props) {
  return (
    <img
      className="w-14 h-14 rounded-lg object-cover border border-slate-900/20 dark:border-white/20"
      {...props}
    />
  );
}

export function McpIconLabel(props) {
  return (
    <Box
      tone="body"
      padding="4"
      rounded="lg"
      textSize="sm"
      bordered
      dashed
      className="border-slate-900/20 dark:border-white/20"
      {...props}
    />
  );
}

export function McpNewDescriptionText(props) {
  return (
    <TextAreaField
      variant="inset"
      scale="tall"
      rounded="lg"
      layout="plain"
      className="resize-y"
      {...props}
    />
  );
}

export function McpNewAdvancedToggle(props) {
  return (
    <Button layout="row" gap="2" scale="sm" focusOutline="none" {...props} />
  );
}

export function McpNewHeaderAddButton(props) {
  return (
    <LinkButton
      variant="linkHover"
      scale="sm"
      className="dark:hover:text-blue-300 focus:outline-none"
      {...props}
    />
  );
}

export function CallbackUrlText(props) {
  return (
    <Text
      scale="xs"
      rounded="md"
      px="3"
      py="2"
      grow
      fill="grayDim"
      breakAll
      mono
      className="dark:text-gray-200"
      {...props}
    />
  );
}

export function McpConnectionActions(props) {
  return <Row justify="end" gap="3" pt="4" align="none" {...props} />;
}
