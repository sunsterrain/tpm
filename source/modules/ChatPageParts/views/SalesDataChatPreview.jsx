import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Trans } from "@lingui/react";
import { LandingStatusIcon } from "../LandingStatusIcon.jsx";
import { SkeletonBar } from "../../components/common/SkeletonBar.jsx";
import { SkeletonBarFaint } from "../../components/common/SkeletonBarFaint.jsx";
import { SkeletonBarHalf } from "../../components/common/SkeletonBarHalf.jsx";
import { DemoPanelColumn } from "../../components/layout/DemoPanelColumn.jsx";
import {
  SalesPreviewAvatar,
  SalesPreviewColumn,
  SalesSkeletonFaint,
  SalesSkeletonLine,
} from "./SalesDataChatPreviewElements.jsx";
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
        <Trans
          id="mOH1Sj" /* Let me retrieve your sales data in 2025 for you */
        />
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
      <SkeletonBarFaint />
      <SalesSkeletonLine />
      <SkeletonBarHalf />
    </SalesPreviewColumn>
  </DemoPanelColumn>
);
