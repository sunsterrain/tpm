import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { Trans } from "@lingui/react";
import { Box } from "../../shared/ui/Box.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ReactNode } from "react";

function GuaranteeCheck(props: TextProps) {
  return (
    <InlineRow
      tone="success"
      noShrink
      rounded="full"
      padding="0.5"
      justify="center"
      className="bg-green-100 dark:bg-green-900/50 dark:text-green-400"
      {...props}
    />
  );
}

function DayMoneyBackGuaranteeCard(props: StackProps) {
  return (
    <Box
      from="smallFlex"
      align="center"
      justify="center"
      gap="2"
      className="flex-row divide-x divide-slate-900/10 dark:divide-white/10"
      {...props}
    />
  );
}

function MoneyBackRow(props: StackProps) {
  return (
    <CenteredRow from="onlyPhone" className="flex-row" wrapItems gapX="2" gapY="1" {...props} />
  );
}

function FeatureLabelRow({ children }: { children: ReactNode }) {
  return (
    <Row gap="0.5" gapSm="1" pxSm="4">
      <GuaranteeCheck>
        <CheckIcon size="3" />
      </GuaranteeCheck>
      <Text weight="medium" scale="xs" nowrap>
        {children}
      </Text>
    </Row>
  );
}

export function LicenseGuarantees() {
  return (
    <>
      <DayMoneyBackGuaranteeCard>
        <FeatureLabelRow>
          <Trans id="dP-CXp" /* 14-day money-back guarantee */ />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sLCpKv" /* Upgrade between plans anytime */ />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="bJ8PyF" /* One-time, no renewal */ />
        </FeatureLabelRow>
      </DayMoneyBackGuaranteeCard>
      <MoneyBackRow>
        <FeatureLabelRow>
          <Trans id="zm937H" /* Money-back */ />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="Ptt2nh" /* Upgrade anytime */ />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sTk3n6" /* No renewal */ />
        </FeatureLabelRow>
      </MoneyBackRow>
    </>
  );
}
