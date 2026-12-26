import { Text } from "../../shared/ui/Text.jsx";
import { CachingPreviewStage } from "./CachingPreviewStage.jsx";

export const PromptCachingPreview = () => (
  <CachingPreviewStage>
    <Text w="250px" aspect="498/160">
      <img
        loading="lazy"
        decoding="async"
        src="/assets/landing-page/prompt-caching.webp"
      />
    </Text>
  </CachingPreviewStage>
);
