import { Text } from "../../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { SkeletonBarFaint } from "../../../shared/ui/common/SkeletonBarFaint.jsx";
import { SkeletonBar } from "../../../shared/ui/common/SkeletonBar.jsx";
import { SkeletonBarHalf } from "../../../shared/ui/common/SkeletonBarHalf.jsx";
import { DemoPanelColumn } from "../../../shared/ui/layout/DemoPanelColumn.jsx";
import { DemoTextColumn } from "../../../shared/ui/text/DemoTextColumn.jsx";
import {
  TemporaryChatText,
  TemporarySkeletonFaint,
  TemporarySkeletonLine,
} from "./TemporaryChatPreviewElements.jsx";

export const TemporaryChatPreview = () => (
  <DemoPanelColumn align="center">
    <TemporaryChatText>
      <Trans id="fcu9l_" /* Temporary Chat */ />
    </TemporaryChatText>
    <Text scale="xs" tone="captionSlate">
      <Trans id="NXJNUg" /* This chat won't appear in your history */ />
    </Text>
    <DemoTextColumn>
      <SkeletonBarFaint />
      <TemporarySkeletonLine />
      <TemporarySkeletonFaint />
      <SkeletonBar />
      <SkeletonBarHalf />
    </DemoTextColumn>
  </DemoPanelColumn>
);
