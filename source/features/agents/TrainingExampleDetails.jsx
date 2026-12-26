import { NoneText } from "./ui/NoneText.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { OneTrainingExampleBlock } from "./ui/OneTrainingExampleBlock.jsx";
import { TitledParagraph } from "./ui/TitledParagraph.jsx";

/** The example questions and answers the agent learns from. */
export function TrainingExampleDetails({ character }) {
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
