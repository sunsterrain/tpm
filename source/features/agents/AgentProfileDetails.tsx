import { NoneText } from "./ui/NoneText.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { LabeledText } from "./ui/LabeledText.tsx";
import { Trans } from "@lingui/react";
import type { Agent } from "../../shared/types";

/** The name, description, categories and picture of the agent. */
export function AgentProfileDetails({ character }: { character: Agent }) {
  return (
    <Column pb="5" gap="5">
      <LabeledText label={<Trans id="M8er_5" /* Name: */ />}>
        {character?.title || <NoneText />}
      </LabeledText>
      <LabeledText label={<Trans id="Dvc8Qg" /* Description: */ />}>
        {character?.description || <NoneText />}
      </LabeledText>
      <LabeledText label={<Trans id="U3s1Np" /* Categories: */ />}>
        {character?.categories?.join(", ") || <NoneText />}
      </LabeledText>
      <LabeledText label={<Trans id="xvRniw" /* Profile Picture URL: */ />}>
        {character?.avatarURL || <NoneText />}
      </LabeledText>
      <LabeledText label={<Trans id="VKWKHR" /* Pin on the main page: */ />}>
        {character?.pinned ? <Trans id="l75CjT" /* Yes */ /> : <Trans id="1UzENP" /* No */ />}
      </LabeledText>
    </Column>
  );
}
