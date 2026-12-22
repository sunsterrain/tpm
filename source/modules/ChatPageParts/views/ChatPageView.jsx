import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { LandingStatusIcon } from "../LandingStatusIcon.jsx";
import { SkeletonBar } from "../../components/common/SkeletonBar.jsx";
import { SkeletonBarFaint } from "../../components/common/SkeletonBarFaint.jsx";
import { SkeletonBarHalf } from "../../components/common/SkeletonBarHalf.jsx";
export let ChatPageView = () => (
  <Stack
    fullWidth
    fullHeight
    padding="6"
    layout="column"
    justify="center"
    gap="3"
    mt="5"
  >
    <Text layout="row" gap="2" scale="xs">
      <span className="w-6 h-6 block rounded-full overflow-hidden">
        <img
          loading="lazy"
          decoding="async"
          src="https://custom.typingmind.com/assets/models/claude.webp"
        />
      </span>
      <Text weight="medium">
        <Trans id="mOH1Sj" />
      </Text>
    </Text>
    <Text className="ms-7" layout="row" gap="2" scale="xs">
      <LandingStatusIcon />
      <span>
        <Trans id="HSYvAO" />
      </span>
    </Text>
    <Text className="ps-7" flex extraClassName="flex-col" gap="2" fullWidth>
      <span className="w-2/3 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <SkeletonBar />
      <SkeletonBarFaint />
      <span className="w-3/4 h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <SkeletonBarHalf />
    </Text>
  </Stack>
);
