import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Trans } from "@lingui/react";
import { LandingStatusIcon } from "./LandingStatusIcon.tsx";
import { SkeletonBar } from "../../shared/ui/common/SkeletonBar.tsx";
import { DemoPanelColumn } from "../../shared/ui/layout/DemoPanelColumn.tsx";
import {
  SalesPreviewAvatar,
  SalesPreviewColumn,
  SalesSkeletonFaint,
  SalesSkeletonLine,
} from "./SalesDataChatPreviewElements.tsx";

export const SalesDataChatPreview = () => (
  <DemoPanelColumn mt="5">
    <InlineRow gap="2" scale="xs">
      <SalesPreviewAvatar>
        <img
          loading="lazy"
          decoding="async"
          src="https://custom.typingmind.com/assets/models/claude.webp"
        />
      </SalesPreviewAvatar>
      <Text weight="medium">
        <Trans id="mOH1Sj" /* Let me retrieve your sales data in 2025 for you */ />
      </Text>
    </InlineRow>
    <InlineRow ms="7" gap="2" scale="xs">
      <LandingStatusIcon />
      <span>
        <Trans id="HSYvAO" /* Searching Knowledge Base... */ />
      </span>
    </InlineRow>
    <SalesPreviewColumn>
      <SalesSkeletonFaint />
      <SkeletonBar />
      <SkeletonBar faint />
      <SalesSkeletonLine />
      <SkeletonBar faint half />
    </SalesPreviewColumn>
  </DemoPanelColumn>
);
