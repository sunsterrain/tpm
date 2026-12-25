import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { Trans } from "@lingui/react";
import { Box } from "../../components/ui/Box.jsx";
function FeatureLabelRow({ children }) {
  return (
    <Row gap="0.5" gapSm="1" pxSm="4">
      <InlineRow
        tone="success"
        noShrink
        rounded="full"
        padding="0.5"
        justify="center"
        className="bg-green-100 dark:bg-green-900/50 dark:text-green-400"
      >
        <CheckIcon className="w-3 h-3" />
      </InlineRow>
      <Text weight="medium" scale="xs" nowrap>
        {children}
      </Text>
    </Row>
  );
}
export function LicenseGuarantees() {
  return (
    <>
      <Box
        from="smallFlex"
        align="center"
        justify="center"
        gap="2"
        className="flex-row divide-x divide-slate-900/10 dark:divide-white/10"
      >
        <FeatureLabelRow>
          <Trans id="dP-CXp" /* 14-day money-back guarantee */ />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sLCpKv" /* Upgrade between plans anytime */ />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="bJ8PyF" /* One-time, no renewal */ />
        </FeatureLabelRow>
      </Box>
      <CenteredRow
        from="onlyPhone"
        className="flex-row"
        wrapItems
        gapX="2"
        gapY="1"
      >
        <FeatureLabelRow>
          <Trans id="zm937H" /* Money-back */ />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="Ptt2nh" /* Upgrade anytime */ />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sTk3n6" /* No renewal */ />
        </FeatureLabelRow>
      </CenteredRow>
    </>
  );
}
