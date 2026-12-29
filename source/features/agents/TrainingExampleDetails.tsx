import { NoneText } from "./ui/NoneText.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { OneTrainingExampleBlock } from "./ui/OneTrainingExampleBlock.tsx";
import { TitledParagraph } from "./ui/TitledParagraph.tsx";
import type { Agent } from "../../shared/types";

/** The example questions and answers the agent learns from. */
export function TrainingExampleDetails({ character }: { character: Agent }) {
  return (
    <Column pb="5" gap="5">
      {character.trainingExamples?.length ? (
        <Stack space="4">
          {character.trainingExamples.map((trainingExample, index) => (
            <OneTrainingExampleBlock data-element-key={trainingExample.id} key={trainingExample.id}>
              <div>
                <SplitRow gap="2">
                  <Stack weight="semibold" mb="1">
                    <Trans id="y9LVx0" /* User Message */ />:
                  </Stack>
                </SplitRow>
                <Paragraph mt="1">{trainingExample.userText}</Paragraph>
              </div>
              <TitledParagraph title={<Trans id="fyOcj3" /* Assistant Response: */ />}>
                {trainingExample.assistantText}
              </TitledParagraph>
            </OneTrainingExampleBlock>
          ))}
        </Stack>
      ) : (
        <NoneText as="div" />
      )}
    </Column>
  );
}
