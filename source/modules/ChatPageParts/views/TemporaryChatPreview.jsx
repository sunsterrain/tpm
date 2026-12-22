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
      className="bg-slate-900 text-white"
      px="2.5"
      py="1.5"
      rounded="full"
      scale="xs"
      weight="medium"
    >
      <Trans id="fcu9l_" /* Temporary Chat */ />
    </Text>
    <Text scale="xs" className="text-slate-600">
      <Trans id="NXJNUg" /* This chat won't appear in your history */ />
    </Text>
    <Text flex className="flex-col" gap="2" fullWidth>
      <SkeletonBarFaint />
      <span className="w-2/3 h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-3/4 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <SkeletonBar />
      <SkeletonBarHalf />
    </Text>
  </Column>
);
