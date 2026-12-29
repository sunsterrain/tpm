import { NoneText } from "./ui/NoneText.tsx";

import { OneTrainingExampleBlock } from "./ui/OneTrainingExampleBlock.tsx";

import { Trans } from "@lingui/react";

import { TitledParagraph } from "./ui/TitledParagraph.tsx";

/** The usage limits of an agent. */
export function AppliedLimitList({ limitRows }: { limitRows: any[] }) {
  return (
    <div className="flex flex-col pb-5 gap-5">
      {limitRows?.length ? (
        <div className="space-y-4">
          {limitRows.map((item, index) => (
            <OneTrainingExampleBlock data-element-key={item.id} key={item.id}>
              <div>
                <div className="flex justify-between items-center gap-2">
                  <div className="font-semibold mb-1">
                    <Trans
                      id="Limit #{0}"
                      values={{
                        0: index + 1,
                      }}
                    />
                    :
                  </div>
                </div>
                <p className="mt-1">{item.limitGroup}</p>
              </div>
              <TitledParagraph title={<Trans id="Limit target:" />}>
                {item.applyForUsers}
              </TitledParagraph>
              {item.appliedRule != "all" ? (
                <TitledParagraph title={<Trans id="User Groups:" />}>
                  {item.userGroups}
                </TitledParagraph>
              ) : null}
            </OneTrainingExampleBlock>
          ))}
        </div>
      ) : (
        <NoneText as="div" />
      )}
    </div>
  );
}
