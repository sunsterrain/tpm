import { Column } from "../../shared/ui/Column.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { OneTrainingExampleBlock } from "./ui/OneTrainingExampleBlock.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { TitledParagraph } from "./ui/TitledParagraph.jsx";
import { Text } from "../../shared/ui/Text.jsx";

/** The training examples of the agent. */
export function TrainingExampleList({ limitRows }) {
  return (
    <Column pb="5" gap="5">
      {limitRows?.length ? (
        <Stack space="4">
          {limitRows.map((item, index) => (
            <OneTrainingExampleBlock data-element-key={item.id} key={item.id}>
              <div>
                <SplitRow gap="2">
                  <Stack weight="semibold" mb="1">
                    <Trans
                      id="p1R7Bt"
                      /* Limit #{0} */ values={{
                        0: index + 1,
                      }}
                    />
                    :
                  </Stack>
                </SplitRow>
                <Paragraph mt="1">{item.limitGroup}</Paragraph>
              </div>
              <TitledParagraph title={<Trans id="LAoKgo" /* Limit target: */ />}>
                {item.applyForUsers}
              </TitledParagraph>
              {item.appliedRule != "all" ? (
                <TitledParagraph title={<Trans id="or5TTa" /* User Groups: */ />}>
                  {item.userGroups}
                </TitledParagraph>
              ) : null}
            </OneTrainingExampleBlock>
          ))}
        </Stack>
      ) : (
        <Text as="div" tone="captionGray" italic>
          <Trans id="EdQY6l" /* None */ />
        </Text>
      )}
    </Column>
  );
}
