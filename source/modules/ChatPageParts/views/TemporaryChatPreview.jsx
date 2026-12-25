import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { SkeletonBarFaint } from "../../components/common/SkeletonBarFaint.jsx";
import { SkeletonBar } from "../../components/common/SkeletonBar.jsx";
import { SkeletonBarHalf } from "../../components/common/SkeletonBarHalf.jsx";
import { DemoPanelColumn } from "../../components/layout/DemoPanelColumn.jsx";
import { DemoTextColumn } from "../../components/text/DemoTextColumn.jsx";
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
