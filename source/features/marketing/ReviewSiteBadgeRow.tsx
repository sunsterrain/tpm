import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import type { ComponentProps } from "react";
import { Box } from "../../shared/ui/Box.tsx";
import { REVIEW_SITE_BADGES } from "./reviewSiteBadges.ts";
import { useLingui } from "@lingui/react";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function ReviewSiteGrid({ roomy, ...props }: Omit<StackProps, "roomy"> & { roomy: boolean }) {
  return (
    <Stack
      layout="grid"
      align="center"
      justify="center"
      gapX="5"
      columns="2"
      mx="auto"
      fitWidth
      className={roomy ? "@[650px]:grid-cols-4" : "@[465px]:grid-cols-4"}
      {...props}
    />
  );
}

type ReviewSiteBadgeProps = Omit<ComponentProps<typeof SplitRow>, "roomy" | "secondRow"> & {
  roomy: boolean;
  secondRow: boolean;
};

function ReviewSiteBadge({ roomy, secondRow, ...props }: ReviewSiteBadgeProps) {
  return (
    <SplitRow
      aspect="572/506"
      className={joinClassNames(
        roomy ? "w-[145px] @[420px]:w-[160px]" : "w-[120px]",
        secondRow ? (roomy ? "-mt-8 @[650px]:mt-0" : "-mt-6 @[465px]:mt-0") : "",
      )}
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
