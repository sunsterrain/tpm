import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { LandingSectionTitle } from "./LandingPageElements.jsx";
import { LandingFeatureGrid } from "./LandingPageElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Column } from "../../shared/ui/Column.jsx";
import { LandingFeatureTabSummary } from "./LandingPageElements.jsx";
import { FeatureTabDescription } from "./LandingPageElements.jsx";
import { FeatureTabStage } from "./LandingPageElements.jsx";
import { LandingFadeSlide } from "./ui/LandingFadeSlide.jsx";
import { LandingScreenshotInset } from "./ui/LandingScreenshotInset.jsx";
import { LandingFrostedBackdrop } from "./ui/LandingFrostedBackdrop.jsx";
import { LandingScreenshotFrame } from "./ui/LandingScreenshotFrame.jsx";
import { FeatureTabProgressTrack } from "./LandingPageElements.jsx";
import { FeatureTabProgressFill } from "./LandingPageElements.jsx";
import { FeatureTabPictures } from "./LandingPageElements.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.jsx";

export function LandingFeatureTabs({
  title,
  items,
  className,
  showImageFirst = false,
  ctaText,
  onBuyClick,
}) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <Stack space="10" maxWidth="6xl" mx="auto">
      <LandingSectionTitle>{title}</LandingSectionTitle>
      <LandingFeatureGrid className={joinClassNames(className)}>
        <Column gapY="2" className={joinClassNames(showImageFirst ? "sm:order-2" : "sm:order-1")}>
          {items.map((item, index) => (
            <Stack position="relative" group key={index}>
              <details open={openIndex === index} className={joinClassNames("group no-marker")}>
                <LandingFeatureTabSummary
                  data-element-id="landing-feature-tab"
                  data-element-key={item.id}
                  onClick={(event) => {
                    event.preventDefault();
                    setOpenIndex(index);
                  }}
                  className={
                    openIndex === index
                      ? "font-semibold text-slate-900"
                      : "font-medium text-slate-600 border-b border-slate-200"
                  }
                >
                  {item.text}
                </LandingFeatureTabSummary>
                <FeatureTabDescription
                  className={joinClassNames(
                    openIndex === index ? "border-b-2 border-slate-900" : "",
                    openIndex === index
                      ? "opacity-100 max-h-40"
                      : "opacity-0 max-h-0 overflow-hidden",
                  )}
                >
                  {item.description}
                </FeatureTabDescription>
                <FeatureTabStage>
                  <LandingFadeSlide
                    opacity={openIndex === index ? "full" : "none"}
                    clickThrough={!(openIndex === index)}
                  >
                    <LandingScreenshotInset>
                      <LandingFrostedBackdrop />
                      <LandingScreenshotFrame overflow="hidden" noShrink>
                        <img
                          loading="lazy"
                          decoding="async"
                          src={item.image}
                          alt={item.text}
                          className="w-full aspect-[1420/1080]"
                        />
                      </LandingScreenshotFrame>
                    </LandingScreenshotInset>
                  </LandingFadeSlide>
                </FeatureTabStage>
              </details>
              {openIndex !== index && (
                <FeatureTabProgressTrack>
                  <FeatureTabProgressFill />
                </FeatureTabProgressTrack>
              )}
            </Stack>
          ))}
        </Column>
        <FeatureTabPictures
          className={joinClassNames(
            "@[1000px]:block min-h-[300px] aspect-[1420/1080]",
            showImageFirst ? "sm:order-1" : "sm:order-2",
          )}
        >
          {items.map((item, index) => (
            <LandingFadeSlide
              opacity={openIndex === index ? "full" : "none"}
              clickThrough={!(openIndex === index)}
              key={index}
            >
              <LandingScreenshotInset>
                <LandingFrostedBackdrop />
                <LandingScreenshotFrame>
                  <img
                    loading="lazy"
                    decoding="async"
                    src={item.image}
                    alt={item.text}
                    className="w-full aspect-[1420/1080]"
                  />
                </LandingScreenshotFrame>
              </LandingScreenshotInset>
            </LandingFadeSlide>
          ))}
        </FeatureTabPictures>
      </LandingFeatureGrid>
      <CenteredRow mx="auto" fullWidth>
        <LandingBuyLicenseButton
          placement="feature-showcase"
          ctaText={ctaText}
          onClick={onBuyClick}
        />
      </CenteredRow>
    </Stack>
  );
}
