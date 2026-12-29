import type { ComponentProps } from "react";

import { Trans } from "@lingui/react";
import { SkeletonBar } from "../../../shared/ui/common/SkeletonBar.tsx";
import { DemoPanelColumn } from "../../../shared/ui/layout/DemoPanelColumn.tsx";
import { DemoTextColumn } from "../../../shared/ui/text/DemoTextColumn.tsx";

function TemporaryChatText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-white bg-slate-900 px-2.5 py-1.5 rounded-full text-xs font-medium"
      {...props}
    />
  );
}

export const TemporaryChatPreview = () => (
  <DemoPanelColumn className="items-center">
    <TemporaryChatText>
      <Trans id="Temporary Chat" />
    </TemporaryChatText>
    <span className="text-xs text-slate-600">
      <Trans id="This chat won't appear in your history" />
    </span>
    <DemoTextColumn>
      <SkeletonBar faint />
      <span className="animate-pulse duration-500 transition-all rounded-full bg-slate-900/10 w-2/3 h-2.5" />
      <span className="animate-pulse duration-500 transition-all rounded-full bg-slate-900/5 w-3/4 h-2.5" />
      <SkeletonBar />
      <SkeletonBar faint half />
    </DemoTextColumn>
  </DemoPanelColumn>
);
