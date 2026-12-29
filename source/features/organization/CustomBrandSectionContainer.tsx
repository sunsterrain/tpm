import { Box } from "../../shared/ui/Box.tsx";
import { useTheme } from "../../application/useTheme.ts";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { BrandNameSection, BrandTaglineCard } from "./CustomBrandSectionContainerElements.tsx";
import type { HostConfig } from "../../shared/types";

export function CustomBrandSectionContainer({
  hostConfig,
  align = "top",
}: {
  hostConfig: HostConfig;
  align?: "top";
}) {
  const { isDarkMode } = useTheme();
  return (
    <CenteredRow
      data-element-id="custom-brand-section-container"
      pb="6"
      px="6"
      pt={align === "top" ? "6" : "calc(50svh-200px)"}
    >
      {hostConfig.bannerURL ? (
        <Box
          as="img"
          src={(isDarkMode && hostConfig.darkBannerURL) || hostConfig.bannerURL}
          alt={hostConfig.brand}
          data-element-id="brand-banner"
          fullWidth
          maxWidth="600px"
        />
      ) : (
        <div>
          <CenteredRow spaceX="2">
            <Box
              as="img"
              src={
                (isDarkMode && hostConfig.darkLogoURL) ||
                hostConfig.logoURL ||
                "/favicon-192x192.png"
              }
              alt={hostConfig.brand}
              data-element-id="brand-icon"
              box="12"
              rounded="lg"
              fit="cover"
            />
            <BrandNameSection data-element-id="brand-name">
              <span>{hostConfig.brand}</span>
            </BrandNameSection>
          </CenteredRow>
          <BrandTaglineCard data-element-id="brand-tagline">{hostConfig.tagline}</BrandTaglineCard>
        </div>
      )}
    </CenteredRow>
  );
}
