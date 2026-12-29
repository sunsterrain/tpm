import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.tsx";

/** "None", shown where an agent has nothing set. */
export function NoneText({ as }: { as?: "div" }) {
  return (
    <Text as={as} tone="captionGray" italic>
      <Trans id="EdQY6l" /* None */ />
    </Text>
  );
}
