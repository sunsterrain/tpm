import { Text } from "../../shared/ui/Text.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function CachingPreviewStage(props: StackProps) {
  return <CenteredRow fullWidth fullHeight padding="6" mt="5" {...props} />;
}

export const PromptCachingPreview = () => (
  <CachingPreviewStage>
    <Text w="250px" aspect="498/160">
      <img loading="lazy" decoding="async" src="/assets/landing-page/prompt-caching.webp" />
    </Text>
  </CachingPreviewStage>
);
