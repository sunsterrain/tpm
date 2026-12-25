import { Text } from "../../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { SkeletonBar } from "../../../shared/ui/common/SkeletonBar.jsx";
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
      <SkeletonBar faint />
      <TemporarySkeletonLine />
      <TemporarySkeletonFaint />
      <SkeletonBar />
      <SkeletonBar faint half />
    </DemoTextColumn>
  </DemoPanelColumn>
);
