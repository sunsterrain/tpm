import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { SkeletonBar } from "../../../shared/ui/common/SkeletonBar.tsx";
import { DemoPanelColumn } from "../../../shared/ui/layout/DemoPanelColumn.tsx";
import { DemoTextColumn } from "../../../shared/ui/text/DemoTextColumn.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

function TemporaryChatText(props: TextProps) {
  return (
    <Text
      tone="white"
      className="bg-slate-900"
      px="2.5"
      py="1.5"
      rounded="full"
      scale="xs"
      weight="medium"
      {...props}
    />
  );
}

function TemporarySkeletonLine(props: TextProps) {
  return <Text skeleton rounded="full" fill="inkSoft" w="2/3" className="h-2.5" {...props} />;
}

function TemporarySkeletonFaint(props: TextProps) {
  return <Text skeleton rounded="full" fill="inkFaint" className="w-3/4 h-2.5" {...props} />;
}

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
