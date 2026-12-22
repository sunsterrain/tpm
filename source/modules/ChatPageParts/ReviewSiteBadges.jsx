import "../ChatPage.jsx";
import { REVIEW_SITE_BADGES } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function ReviewSiteBadges({ size = "medium", includeDarkMode = false }) {
  const { _ } = useLingui();
  return (
    <ContainerBox>
      <Stack
        layout="grid"
        align="center"
        justify="center"
        gapX="5"
        columns="2"
        mx="auto"
        fitWidth
        className={joinClassNames(
          "-mt-5",
          size === "medium" ? "@[650px]:grid-cols-4" : "@[465px]:grid-cols-4",
        )}
      >
        {REVIEW_SITE_BADGES.map(({ name, badge, darkBadge }, index) => (
          <SplitRow
            className={joinClassNames(
              "aspect-[572/506]",
              size === "medium" ? "w-[145px] @[420px]:w-[160px]" : "w-[120px]",
              index === 2 || index === 3
                ? size === "medium"
                  ? "-mt-8 @[650px]:mt-0"
                  : "-mt-6 @[465px]:mt-0"
                : "",
            )}
            key={index}
          >
            <img
              src={badge}
              className={includeDarkMode ? "dark:hidden block" : "block"}
              alt={_({
                id: "DmyGvx" /* {name} - TypingMind reviews */,
                values: {
                  name,
                },
              })}
            />
            <img
              src={darkBadge}
              className={includeDarkMode ? "dark:block hidden" : "hidden"}
              alt={_({
                id: "DmyGvx" /* {name} - TypingMind reviews */,
                values: {
                  name,
                },
              })}
            />
          </SplitRow>
        ))}
      </Stack>
    </ContainerBox>
  );
}
