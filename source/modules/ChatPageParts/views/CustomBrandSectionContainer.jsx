import { useTheme } from "../../Theme.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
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
            <div
              data-element-id="brand-name"
              className="font-semibold text-4xl sm:text-5xl text-black dark:text-white flex items-center justify-center gap-2"
            >
              <span>{hostConfig.brand}</span>
            </div>
          </CenteredRow>
          <div
            data-element-id="brand-tagline"
            className="text-center my-4 font-light text-base sm:text-xl sm:my-6 text-black dark:text-white"
          >
            {hostConfig.tagline}
          </div>
        </div>
      )}
    </CenteredRow>
  );
}
