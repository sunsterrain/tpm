import { NoneText } from "./ui/NoneText.tsx";
import { TRAINING_DATA_ACCESSIBILITY } from "../knowledge/knowledgeSources.ts";
import { Trans } from "@lingui/react";

import { LabeledText } from "./ui/LabeledText.tsx";
import type { Agent } from "../../shared/types";

/** Which part of the knowledge base the agent may read. */
export function AgentKnowledgeScope({ character }: { character: Agent }) {
  return (
    <div className="flex flex-col pb-5 gap-5">
      <LabeledText label={<Trans id="Scope:" />}>
        {character.trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.NONE ? (
          <Trans id="NOT allow to access to any data in knowledge base" />
        ) : character.trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
          <Trans id="Only allow access to some knowledge base data based on tags" />
        ) : (
          <Trans id="Allow access to all data in knowledge base" />
        )}
      </LabeledText>
      {character.trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
        <LabeledText label={<Trans id="Training Data Tags:" />}>
          {character?.trainingDataTags?.join(", ") || <NoneText />}
        </LabeledText>
      ) : null}
    </div>
  );
}
