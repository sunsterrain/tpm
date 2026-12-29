import type { ComponentProps } from "react";
import { useTheme } from "../../application/useTheme.ts";

import type { HostConfig } from "../../shared/types";

function BrandNameSection(props: ComponentProps<"div">) {
  return (
    <div
      className="text-black dark:text-white flex items-center justify-center gap-2 font-semibold text-4xl sm:text-5xl"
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
    <div
      data-element-id="custom-brand-section-container"
      className={`flex items-center justify-center pb-6 px-6 ${align === "top" ? "pt-6" : "pt-[calc(50svh-200px)]"}`}
    >
      {hostConfig.bannerURL ? (
        <img
          src={(isDarkMode && hostConfig.darkBannerURL) || hostConfig.bannerURL}
          alt={hostConfig.brand}
          data-element-id="brand-banner"
          className="w-full max-w-[600px]"
        />
      ) : (
        <div>
          <div className="flex items-center justify-center space-x-2">
            <img
              src={
                (isDarkMode && hostConfig.darkLogoURL) ||
                hostConfig.logoURL ||
                "/favicon-192x192.png"
              }
              alt={hostConfig.brand}
              data-element-id="brand-icon"
              className="h-12 w-12 rounded-lg object-cover"
            />
            <BrandNameSection data-element-id="brand-name">
              <span>{hostConfig.brand}</span>
            </BrandNameSection>
          </div>
          <div
            className="text-black dark:text-white text-base text-center my-4 font-light sm:text-xl sm:my-6"
            data-element-id="brand-tagline"
          >
            {hostConfig.tagline}
          </div>
        </div>
      )}
    </div>
  );
}
