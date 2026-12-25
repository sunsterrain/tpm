import { CachingPreviewStage } from "./CachingPreviewStage.jsx";

export const PromptCachingPreview = () => (
  <CachingPreviewStage>
    <span className="w-[250px] aspect-[498/160]">
      <img
        loading="lazy"
        decoding="async"
        src="/assets/landing-page/prompt-caching.webp"
      />
    </span>
  </CachingPreviewStage>
);
