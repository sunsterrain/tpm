import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import "react/jsx-runtime";
import { Trans } from "@lingui/react";
function FeatureLabelRow({ children }) {
  return (
    <Row gap="0.5" gapSm="1" pxSm="4">
      <InlineRow
        tone="success"
        noShrink
        rounded="full"
        padding="0.5"
        className="justify-center bg-green-100 dark:bg-green-900/50 dark:text-green-400"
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
      <div className="hidden sm:flex flex-row items-center gap-2 justify-center divide-x divide-slate-900/10 dark:divide-white/10">
        <FeatureLabelRow>
          <Trans id="dP-CXp" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sLCpKv" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="bJ8PyF" />
        </FeatureLabelRow>
      </div>
      <CenteredRow className="sm:hidden flex-row" wrapItems gapX="2" gapY="1">
        <FeatureLabelRow>
          <Trans id="zm937H" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="Ptt2nh" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sTk3n6" />
        </FeatureLabelRow>
      </CenteredRow>
    </>
  );
}
