import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
export const PromptCachingPreview = () => (
  <CenteredRow fullWidth fullHeight padding="6" mt="5">
    <span className="w-[250px] aspect-[498/160]">
      <img
        loading="lazy"
        decoding="async"
        src="/assets/landing-page/prompt-caching.webp"
      />
    </span>
  </CenteredRow>
);
