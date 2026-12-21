import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { LandingStatusIcon } from "../LandingStatusIcon.jsx";
export let ChatPageView = () => (
  <Stack
    layout="column"
    justify="center"
    gap="3"
    fullWidth
    className="h-full p-6 mt-5"
  >
    <Text as="span" scale="xs" layout="row" gap="2">
      <span className="w-6 h-6 block rounded-full overflow-hidden">
        <img
          loading="lazy"
          decoding="async"
          src="https://custom.typingmind.com/assets/models/claude.webp"
        />
      </span>
      <Text as="span" weight="medium">
        <Trans id="mOH1Sj" />
      </Text>
    </Text>
    <Text as="span" scale="xs" layout="row" gap="2" className="ms-7">
      <LandingStatusIcon />
      <span>
        <Trans id="HSYvAO" />
      </span>
    </Text>
    <span className="ps-7 flex flex-col gap-2 w-full">
      <span className="w-2/3 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-full h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-full h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-3/4 h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-1/2 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
    </span>
  </Stack>
);
