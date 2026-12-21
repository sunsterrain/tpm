import { Theme } from "../../Theme.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { BrandBanner } from "../../components/media/BrandBanner.jsx";
import { BrandIcon } from "../../components/media/BrandIcon.jsx";
import { BrandName } from "../../components/layout/BrandName.jsx";
import { BrandTagline } from "../../components/layout/BrandTagline.jsx";
export function CustomBrandSectionContainerView({ hostConfig, align = "top" }) {
  let { isDarkMode } = Theme();
  return (
    <div
      data-element-id="custom-brand-section-container"
      className={joinClassNames(
        "px-6 pb-6 flex items-center justify-center",
        "top" === align ? "pt-6" : "pt-[calc(50svh-200px)]",
      )}
    >
      {hostConfig.bannerURL ? (
        <BrandBanner
          src={(isDarkMode && hostConfig.darkBannerURL) || hostConfig.bannerURL}
          alt={hostConfig.brand}
        />
      ) : (
        <div>
          <div className="flex items-center justify-center space-x-2">
            <BrandIcon
              src={
                (isDarkMode && hostConfig.darkLogoURL) ||
                hostConfig.logoURL ||
                "/favicon-192x192.png"
              }
              alt={hostConfig.brand}
            />
            <BrandName>
              <span>{hostConfig.brand}</span>
            </BrandName>
          </div>
          <BrandTagline>{hostConfig.tagline}</BrandTagline>
        </div>
      )}
    </div>
  );
}
