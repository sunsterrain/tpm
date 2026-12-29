import { NoneText } from "./ui/NoneText.tsx";
import { TRAINING_DATA_ACCESSIBILITY } from "../knowledge/knowledgeSources.ts";
import { Trans } from "@lingui/react";
import { Column } from "../../shared/ui/Column.tsx";
import { LabeledText } from "./ui/LabeledText.tsx";
import type { Agent } from "../../shared/types";

/** Which part of the knowledge base the agent may read. */
export function AgentKnowledgeScope({ character }: { character: Agent }) {
  return (
    <Column pb="5" gap="5">
      <LabeledText label={<Trans id="i192JR" /* Scope: */ />}>
        {character.trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.NONE ? (
          <Trans id="F4BUzD" /* NOT allow to access to any data in knowledge base */ />
        ) : character.trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
          <Trans id="TnJB0v" /* Only allow access to some knowledge base data based on tags */ />
        ) : (
          <Trans id="u6njmO" /* Allow access to all data in knowledge base */ />
        )}
      </LabeledText>
      {character.trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
        <LabeledText label={<Trans id="CXbH0B" /* Training Data Tags: */ />}>
          {character?.trainingDataTags?.join(", ") || <NoneText />}
        </LabeledText>
      ) : null}
    </Column>
  );
}
