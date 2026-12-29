import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import type { ComponentProps } from "react";

import { REVIEW_SITE_BADGES } from "./reviewSiteBadges.ts";
import { useLingui } from "@lingui/react";

function ReviewSiteGrid({
  roomy,
  className,
  ...props
}: Omit<ComponentProps<"div">, "roomy"> & { roomy: boolean }) {
  return (
    <div
      className={`grid items-center justify-center gap-x-5 grid-cols-2 mx-auto w-fit ${roomy ? "@[650px]:grid-cols-4" : "@[465px]:grid-cols-4"} ${className ?? ""}`}
      {...props}
    />
  );
}

type ReviewSiteBadgeProps = Omit<ComponentProps<"div">, "roomy" | "secondRow"> & {
  roomy: boolean;
  secondRow: boolean;
};

function ReviewSiteBadge({ roomy, secondRow, ...props }: ReviewSiteBadgeProps) {
  return (
    <div
      className={`flex justify-between items-center aspect-[572/506] ${joinClassNames(
        roomy ? "w-[145px] @[420px]:w-[160px]" : "w-[120px]",
        secondRow ? (roomy ? "-mt-8 @[650px]:mt-0" : "-mt-6 @[465px]:mt-0") : "",
      )}`}
      {...props}
    />
  );
}

export function ReviewSiteBadgeRow({
  size = "medium",
  includeDarkMode = false,
}: {
  size?: "small" | "medium";
  includeDarkMode?: boolean;
}) {
  const { _: translate } = useLingui();
  return (
    <div className="@container">
      <ReviewSiteGrid className="-mt-5" roomy={size === "medium"}>
        {REVIEW_SITE_BADGES.map(({ name, badge, darkBadge }, index) => (
          <ReviewSiteBadge
            roomy={size === "medium"}
            secondRow={index === 2 || index === 3}
            key={index}
          >
            <img
              src={badge}
              className={`block ${includeDarkMode ? "dark:hidden" : ""}`}
              alt={translate("{name} - TypingMind reviews", {
                name,
              })}
            />
            <img
              src={darkBadge}
              className={`hidden ${includeDarkMode ? "dark:block" : ""}`}
              alt={translate("{name} - TypingMind reviews", {
                name,
              })}
            />
          </ReviewSiteBadge>
        ))}
      </ReviewSiteGrid>
    </div>
  );
}
