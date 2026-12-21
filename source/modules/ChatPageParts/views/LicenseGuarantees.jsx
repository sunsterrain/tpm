import { Text } from "../../components/ui/Text.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
function FeatureLabelRow({ children }) {
  return (
    <div className="flex items-center gap-0.5 sm:gap-1 sm:px-4">
      <Text
        as="span"
        tone="success"
        layout="row"
        noShrink
        rounded="full"
        className="p-0.5 justify-center bg-green-100 dark:bg-green-900/50 dark:text-green-400"
      >
        <CheckIcon className="w-3 h-3" />
      </Text>
      <Text as="span" scale="xs" weight="medium" nowrap>
        {children}
      </Text>
    </div>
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
      <div className="flex sm:hidden flex-row flex-wrap items-center gap-x-2 gap-y-1 justify-center">
        <FeatureLabelRow>
          <Trans id="zm937H" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="Ptt2nh" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sTk3n6" />
        </FeatureLabelRow>
      </div>
    </ReactJsxRuntime.Fragment>
  );
}
