import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../components/ui/Text.jsx";
export let ChatPageView2 = () => (
  <Stack
    layout="column"
    align="center"
    justify="center"
    gap="3"
    fullWidth
    className="h-full p-6"
  >
    <span className="bg-slate-900 text-white px-2.5 py-1.5 rounded-full text-xs font-medium">
      <Trans id="fcu9l_" />
    </span>
    <Text as="span" scale="xs" className="text-slate-600">
      <Trans id="NXJNUg" />
    </Text>
    <span className="flex flex-col gap-2 w-full">
      <span className="w-full h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-2/3 h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-3/4 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-full h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-1/2 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
    </span>
  </Stack>
);
