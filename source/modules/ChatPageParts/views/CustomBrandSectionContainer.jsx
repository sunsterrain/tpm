import { useTheme } from "../../Theme.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
export function CustomBrandSectionContainer({ hostConfig, align = "top" }) {
  const { isDarkMode } = useTheme();
  return (
    <CenteredRow
      data-element-id="custom-brand-section-container"
      pb="6"
      px="6"
      className={joinClassNames(
        align === "top" ? "pt-6" : "pt-[calc(50svh-200px)]",
      )}
    >
      {hostConfig.bannerURL ? (
        <img
          src={(isDarkMode && hostConfig.darkBannerURL) || hostConfig.bannerURL}
          alt={hostConfig.brand}
          data-element-id="brand-banner"
          className="max-w-[600px] w-full"
        />
      ) : (
        <div>
          <CenteredRow spaceX="2">
            <img
              src={
                (isDarkMode && hostConfig.darkLogoURL) ||
                hostConfig.logoURL ||
                "/favicon-192x192.png"
              }
              alt={hostConfig.brand}
              data-element-id="brand-icon"
              className="rounded-lg w-12 h-12 object-cover"
            />
            <Stack
              data-element-id="brand-name"
              tone="black"
              layout="row"
              align="center"
              justify="center"
              gap="2"
              weight="semibold"
              className="text-4xl sm:text-5xl"
            >
              <span>{hostConfig.brand}</span>
            </Stack>
          </CenteredRow>
          <Box
            data-element-id="brand-tagline"
            tone="black"
            textSize="base"
            textAlign="center"
            my="4"
            className="font-light sm:text-xl sm:my-6"
          >
            {hostConfig.tagline}
          </Box>
        </div>
      )}
    </CenteredRow>
  );
}
