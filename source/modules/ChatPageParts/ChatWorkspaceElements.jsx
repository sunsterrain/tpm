import { Box } from "../components/ui/Box.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Preformatted } from "../components/ui/Preformatted.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function WorkspaceErrorPanel(props) {
  return (
    <Box
      textAlign="center"
      weight="semibold"
      tone="captionGray"
      className="tracking-wide"
      {...props}
    />
  );
}

export function WorkspaceErrorAdvice(props) {
  return (
    <Text
      layout="inlineFlex"
      justify="center"
      alignItems="center"
      gap="2"
      {...props}
    />
  );
}

export function WorkspaceErrorDetails(props) {
  return (
    <Row
      textSize="xs"
      weight="semibold"
      className="tracking-wide"
      justify="start"
      gap="2"
      {...props}
    />
  );
}

export function AuthErrorDetails(props) {
  return (
    <Preformatted
      scale="xs"
      mono
      scroll="auto"
      maxHeight="200"
      className="bg-gray-200 p-2"
      {...props}
    />
  );
}

export function TemporaryErrorSection(props) {
  return (
    <Stack
      padding="4"
      textAlign="center"
      maxWidth="lg"
      mx="auto"
      space="2"
      {...props}
    />
  );
}

export function UnableToCloneConversationSection(props) {
  return (
    <Stack
      textSize="xl"
      weight="semibold"
      mb="4"
      textAlign="center"
      {...props}
    />
  );
}

export function CloningConversationCenteredActions(props) {
  return (
    <CenteredActions
      textSize="xl"
      weight="semibold"
      mb="4"
      gap="4"
      {...props}
    />
  );
}

export function WorkspaceMessageColumn(props) {
  return (
    <Column
      align="stretch"
      justify="center"
      fullWidth
      responsiveRow
      {...props}
    />
  );
}
