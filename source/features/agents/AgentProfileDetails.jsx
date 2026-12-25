import { Column } from "../../shared/ui/Column.jsx";
import { LabeledText } from "./ui/LabeledText.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";

/** The name, description, categories and picture of the agent. */
export function AgentProfileDetails({ character }) {
  return (
    <Column pb="5" gap="5">
      <LabeledText label={<Trans id="M8er_5" /* Name: */ />}>
        {character?.title || (
          <Text tone="captionGray" italic>
            <Trans id="EdQY6l" /* None */ />
          </Text>
        )}
      </LabeledText>
      <LabeledText label={<Trans id="Dvc8Qg" /* Description: */ />}>
        {character?.description || (
          <Text tone="captionGray" italic>
            <Trans id="EdQY6l" /* None */ />
          </Text>
        )}
      </LabeledText>
      <LabeledText label={<Trans id="U3s1Np" /* Categories: */ />}>
        {character?.categories?.join(", ") || (
          <Text tone="captionGray" italic>
            <Trans id="EdQY6l" /* None */ />
          </Text>
        )}
      </LabeledText>
      <LabeledText label={<Trans id="xvRniw" /* Profile Picture URL: */ />}>
        {character?.avatarURL || (
          <Text tone="captionGray" italic>
            <Trans id="EdQY6l" /* None */ />
          </Text>
        )}
      </LabeledText>
      <LabeledText label={<Trans id="VKWKHR" /* Pin on the main page: */ />}>
        {character?.pinned ? <Trans id="l75CjT" /* Yes */ /> : <Trans id="1UzENP" /* No */ />}
      </LabeledText>
    </Column>
  );
}
