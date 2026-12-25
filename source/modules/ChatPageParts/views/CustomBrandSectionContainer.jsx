import { useTheme } from "../../Theme.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";

import {
  BrandNameSection,
  BrandTaglineCard,
} from "./CustomBrandSectionContainerElements.jsx";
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
            <BrandNameSection data-element-id="brand-name">
              <span>{hostConfig.brand}</span>
            </BrandNameSection>
          </CenteredRow>
          <BrandTaglineCard data-element-id="brand-tagline">
            {hostConfig.tagline}
          </BrandTaglineCard>
        </div>
      )}
    </CenteredRow>
  );
}
