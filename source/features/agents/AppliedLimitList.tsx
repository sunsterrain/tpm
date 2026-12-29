import { NoneText } from "./ui/NoneText.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { OneTrainingExampleBlock } from "./ui/OneTrainingExampleBlock.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { TitledParagraph } from "./ui/TitledParagraph.tsx";

/** The usage limits of an agent. */
export function AppliedLimitList({ limitRows }: { limitRows: any[] }) {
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
        <NoneText as="div" />
      )}
    </Column>
  );
}
