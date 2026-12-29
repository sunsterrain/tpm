import { Trans } from "@lingui/react";
import { LandingStatusIcon } from "./LandingStatusIcon.tsx";
import { SkeletonBar } from "../../shared/ui/common/SkeletonBar.tsx";
import { DemoPanelColumn } from "../../shared/ui/layout/DemoPanelColumn.tsx";

export const SalesDataChatPreview = () => (
  <DemoPanelColumn className="mt-5">
    <span className="flex items-center gap-2 text-xs">
      <span className="h-6 w-6 block rounded-full overflow-hidden">
        <img
          loading="lazy"
          decoding="async"
          src="https://custom.typingmind.com/assets/models/claude.webp"
        />
      </span>
      <span className="font-medium">
        <Trans id="Let me retrieve your sales data in 2025 for you" />
      </span>
    </span>
    <span className="flex items-center ms-7 gap-2 text-xs">
      <LandingStatusIcon />
      <span>
        <Trans id="Searching Knowledge Base..." />
      </span>
    </span>
    <span className="ps-7 flex flex-col gap-2 w-full">
      <span className="animate-pulse duration-500 transition-all rounded-full bg-slate-900/5 w-2/3 h-2.5" />
      <SkeletonBar />
      <SkeletonBar faint />
      <span className="animate-pulse duration-500 transition-all rounded-full bg-slate-900/10 w-3/4 h-2.5" />
      <SkeletonBar faint half />
    </span>
  </DemoPanelColumn>
);
