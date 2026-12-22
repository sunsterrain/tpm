import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
function FeatureLabelRow({ children }) {
  return (
    <Stack layout="row" align="center" gap="0.5" gapSm="1" pxSm="4">
      <Text
        tone="success"
        layout="row"
        noShrink
        rounded="full"
        padding="0.5"
        className="justify-center bg-green-100 dark:bg-green-900/50 dark:text-green-400"
      >
        <CheckIcon className="w-3 h-3" />
      </Text>
      <Text weight="medium" scale="xs" nowrap>
        {children}
      </Text>
    </Stack>
  );
}
export function LicenseGuarantees() {
  return (
    <ReactJsxRuntime.Fragment>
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
      <Stack
        layout="row"
        className="sm:hidden flex-row"
        wrapItems
        align="center"
        gapX="2"
        gapY="1"
        justify="center"
      >
        <FeatureLabelRow>
          <Trans id="zm937H" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="Ptt2nh" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sTk3n6" />
        </FeatureLabelRow>
      </Stack>
    </ReactJsxRuntime.Fragment>
  );
}
