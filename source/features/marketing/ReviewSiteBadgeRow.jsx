import { ReviewSiteBadge } from "./ReviewSiteBadgeRowElements.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { REVIEW_SITE_BADGES } from "./reviewSiteBadges.ts";
import { useLingui } from "@lingui/react";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { ReviewSiteGrid } from "./ReviewSiteGrid.jsx";

export function ReviewSiteBadgeRow({ size = "medium", includeDarkMode = false }) {
  const { _ } = useLingui();
  return (
    <ContainerBox>
      <ReviewSiteGrid mt="-5" roomy={size === "medium"}>
        {REVIEW_SITE_BADGES.map(({ name, badge, darkBadge }, index) => (
          <ReviewSiteBadge
            roomy={size === "medium"}
            secondRow={index === 2 || index === 3}
            key={index}
          >
            <Box
              as="img"
              src={badge}
              layout="block"
              display={includeDarkMode ? "dark hidden" : undefined}
              alt={_({
                id: "DmyGvx" /* {name} - TypingMind reviews */,
                values: {
                  name,
                },
              })}
            />
            <Box
              as="img"
              src={darkBadge}
              hidden
              display={includeDarkMode ? "dark block" : undefined}
              alt={_({
                id: "DmyGvx" /* {name} - TypingMind reviews */,
                values: {
                  name,
                },
              })}
            />
          </ReviewSiteBadge>
        ))}
      </ReviewSiteGrid>
    </ContainerBox>
  );
}
