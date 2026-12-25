import { Column } from "../../components/ui/Column.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { SkeletonBarFaint } from "../../components/common/SkeletonBarFaint.jsx";
import { SkeletonBar } from "../../components/common/SkeletonBar.jsx";
import { SkeletonBarHalf } from "../../components/common/SkeletonBarHalf.jsx";
export const TemporaryChatPreview = () => (
  <Column
    fullWidth
    fullHeight
    padding="6"
    gap="3"
    align="center"
    justify="center"
  >
    <Text
      tone="white"
      className="bg-slate-900"
      px="2.5"
      py="1.5"
      rounded="full"
      scale="xs"
      weight="medium"
    >
      <Trans id="fcu9l_" /* Temporary Chat */ />
    </Text>
    <Text scale="xs" tone="captionSlate">
      <Trans id="NXJNUg" /* This chat won't appear in your history */ />
    </Text>
    <Text flex column gap="2" fullWidth>
      <SkeletonBarFaint />
      <Text skeleton rounded="full" fill="inkSoft" w="2/3" className="h-2.5" />
      <Text skeleton rounded="full" fill="inkFaint" className="w-3/4 h-2.5" />
      <SkeletonBar />
      <SkeletonBarHalf />
    </Text>
  </Column>
);
