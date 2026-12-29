import { NoneText } from "./ui/NoneText.tsx";

import { LabeledText } from "./ui/LabeledText.tsx";
import { Trans } from "@lingui/react";
import type { Agent } from "../../shared/types";

/** The name, description, categories and picture of the agent. */
export function AgentProfileDetails({ character }: { character: Agent }) {
  return (
    <div className="flex flex-col pb-5 gap-5">
      <LabeledText label={<Trans id="Name:" />}>{character?.title || <NoneText />}</LabeledText>
      <LabeledText label={<Trans id="Description:" />}>
        {character?.description || <NoneText />}
      </LabeledText>
      <LabeledText label={<Trans id="Categories:" />}>
        {character?.categories?.join(", ") || <NoneText />}
      </LabeledText>
      <LabeledText label={<Trans id="Profile Picture URL:" />}>
        {character?.avatarURL || <NoneText />}
      </LabeledText>
      <LabeledText label={<Trans id="Pin on the main page:" />}>
        {character?.pinned ? <Trans id="Yes" /> : <Trans id="No" />}
      </LabeledText>
    </div>
  );
}
