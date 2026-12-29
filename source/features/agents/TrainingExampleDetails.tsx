import { NoneText } from "./ui/NoneText.tsx";
import { Trans } from "@lingui/react";

import { OneTrainingExampleBlock } from "./ui/OneTrainingExampleBlock.tsx";
import { TitledParagraph } from "./ui/TitledParagraph.tsx";
import type { Agent } from "../../shared/types";

/** The example questions and answers the agent learns from. */
export function TrainingExampleDetails({ character }: { character: Agent }) {
  return (
    <div className="flex flex-col pb-5 gap-5">
      {character.trainingExamples?.length ? (
        <div className="space-y-4">
          {character.trainingExamples.map((trainingExample, index) => (
            <OneTrainingExampleBlock data-element-key={trainingExample.id} key={trainingExample.id}>
              <div>
                <div className="flex justify-between items-center gap-2">
                  <div className="font-semibold mb-1">
                    <Trans id="User Message" />:
                  </div>
                </div>
                <p className="mt-1">{trainingExample.userText}</p>
              </div>
              <TitledParagraph title={<Trans id="Assistant Response:" />}>
                {trainingExample.assistantText}
              </TitledParagraph>
            </OneTrainingExampleBlock>
          ))}
        </div>
      ) : (
        <NoneText as="div" />
      )}
    </div>
  );
}
