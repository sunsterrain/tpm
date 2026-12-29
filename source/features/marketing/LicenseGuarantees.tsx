import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { Trans } from "@lingui/react";
import {
  DayMoneyBackGuaranteeCard,
  GuaranteeCheck,
  MoneyBackRow,
} from "./LicenseGuaranteesElements.tsx";
import type { ReactNode } from "react";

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
