import { Box } from "../../shared/ui/Box.jsx";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { LandingSectionTitle } from "./LandingPageElements.jsx";
import { LandingFeatureGrid } from "./LandingPageElements.jsx";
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
      <LandingFeatureGrid className={className}>
        <Column gapY="2" orderSm={showImageFirst ? "2" : "1"}>
          {items.map((item, index) => (
            <Stack position="relative" group key={index}>
              <Box as="details" open={openIndex === index} group className="no-marker">
                <LandingFeatureTabSummary
                  data-element-id="landing-feature-tab"
                  data-element-key={item.id}
                  onClick={(event) => {
                    event.preventDefault();
                    setOpenIndex(index);
                  }}
                  selected={openIndex === index}
                >
                  {item.text}
                </LandingFeatureTabSummary>
                <FeatureTabDescription
                  opacity={openIndex === index ? "full" : "none"}
                  maxHeight={openIndex === index ? "40" : "0"}
                  overflow={openIndex === index ? undefined : "hidden"}
                  selected={openIndex === index}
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
                        <Box
                          as="img"
                          loading="lazy"
                          decoding="async"
                          src={item.image}
                          alt={item.text}
                          fullWidth
                          aspect="1420/1080"
                        />
                      </LandingScreenshotFrame>
                    </LandingScreenshotInset>
                  </LandingFadeSlide>
                </FeatureTabStage>
              </Box>
              {openIndex !== index && (
                <FeatureTabProgressTrack>
                  <FeatureTabProgressFill />
                </FeatureTabProgressTrack>
              )}
            </Stack>
          ))}
        </Column>
        <FeatureTabPictures
          minHeight="300px"
          aspect="1420/1080"
          orderSm={showImageFirst ? "1" : "2"}
          className="@[1000px]:block"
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
                  <Box
                    as="img"
                    loading="lazy"
                    decoding="async"
                    src={item.image}
                    alt={item.text}
                    fullWidth
                    aspect="1420/1080"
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
