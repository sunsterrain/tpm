import { Box } from "../../shared/ui/Box.tsx";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { LandingSectionTitle } from "./LandingPageElements.tsx";
import { LandingFeatureGrid } from "./LandingPageElements.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { LandingFeatureTabSummary } from "./LandingPageElements.tsx";
import { FeatureTabDescription } from "./LandingPageElements.tsx";
import { FeatureTabStage } from "./LandingPageElements.tsx";
import { LandingFadeSlide } from "./ui/LandingFadeSlide.tsx";
import { LandingScreenshotInset } from "./ui/LandingScreenshotInset.tsx";
import { LandingFrostedBackdrop } from "./ui/LandingFrostedBackdrop.tsx";
import { LandingScreenshotFrame } from "./ui/LandingScreenshotFrame.tsx";
import { FeatureTabProgressTrack } from "./LandingPageElements.tsx";
import { FeatureTabProgressFill } from "./LandingPageElements.tsx";
import { FeatureTabPictures } from "./LandingPageElements.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";
import type { MouseEvent, ReactNode } from "react";

interface LandingFeatureTabsProps {
  title: ReactNode;
  items: { text: string; description: string; image: string }[];
  className?: string;
  showImageFirst?: boolean;
  ctaText: boolean | undefined;
  onBuyClick: (event: MouseEvent<any>) => void;
}

export function LandingFeatureTabs({
  title,
  items,
  className,
  showImageFirst = false,
  ctaText,
  onBuyClick,
}: LandingFeatureTabsProps) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <Stack space="10" maxWidth="6xl" mx="auto">
      <LandingSectionTitle>{title}</LandingSectionTitle>
      <LandingFeatureGrid className={className}>
        <Column gapY="2" orderSm={showImageFirst ? "2" : "1"}>
          {items.map((item: any, index: number) => (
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
