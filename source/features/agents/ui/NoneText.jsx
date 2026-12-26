import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.jsx";

/** "None", shown where an agent has nothing set. */
export function NoneText({ as }) {
  return (
    <Text as={as} tone="captionGray" italic>
      <Trans id="EdQY6l" /* None */ />
    </Text>
  );
}
