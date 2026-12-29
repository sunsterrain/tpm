import { Box } from "../../shared/ui/Box.tsx";
import { useTheme } from "../../application/useTheme.ts";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { HostConfig } from "../../shared/types";

function BrandNameSection(props: StackProps) {
  return (
    <Stack
      tone="black"
      layout="row"
      align="center"
      justify="center"
      gap="2"
      weight="semibold"
      className="text-4xl sm:text-5xl"
      {...props}
    />
  );
}

function BrandTaglineCard(props: StackProps) {
  return (
    <Box
      tone="black"
      textSize="base"
      textAlign="center"
      my="4"
      className="font-light sm:text-xl sm:my-6"
      {...props}
    />
  );
}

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
