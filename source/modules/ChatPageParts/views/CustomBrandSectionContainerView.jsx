import { Theme } from "../../Theme.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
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
        <img
          src={(isDarkMode && hostConfig.darkBannerURL) || hostConfig.bannerURL}
          alt={hostConfig.brand}
          data-element-id="brand-banner"
          className="max-w-[600px] w-full"
        />
      ) : (
        <div>
          <Stack
            layout="row"
            align="center"
            justify="center"
            className="space-x-2"
          >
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
          </Stack>
          <div
            data-element-id="brand-tagline"
            className="text-center my-4 font-light text-base sm:text-xl sm:my-6 text-black dark:text-white"
          >
            {hostConfig.tagline}
          </div>
        </div>
      )}
    </div>
  );
}
