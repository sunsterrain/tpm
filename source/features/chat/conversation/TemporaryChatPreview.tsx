import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { SkeletonBar } from "../../../shared/ui/common/SkeletonBar.tsx";
import { DemoPanelColumn } from "../../../shared/ui/layout/DemoPanelColumn.tsx";
import { DemoTextColumn } from "../../../shared/ui/text/DemoTextColumn.tsx";
import {
  TemporaryChatText,
  TemporarySkeletonFaint,
  TemporarySkeletonLine,
} from "./TemporaryChatPreviewElements.tsx";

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
