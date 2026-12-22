import "../ChatPage.jsx";
import { joinClassNames, REVIEW_SITE_BADGES } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
export function IncludeDarkModeView({
  size = "medium",
  includeDarkMode = false,
}) {
  let { _: _ } = useLingui();
  return (
    <Stack container>
      <div
        className={joinClassNames(
          "medium" === size ? "@[650px]:grid-cols-4" : "@[465px]:grid-cols-4",
          "-mt-5 w-fit mx-auto grid grid-cols-2 items-center justify-center gap-x-5",
        )}
      >
        {REVIEW_SITE_BADGES.map(({ name, badge, darkBadge }, index) => (
          <div
            className={joinClassNames(
              "medium" === size ? "w-[145px] @[420px]:w-[160px]" : "w-[120px]",
              2 === index || 3 === index
                ? "medium" === size
                  ? "-mt-8 @[650px]:mt-0"
                  : "-mt-6 @[465px]:mt-0"
                : "",
              "flex justify-between items-center aspect-[572/506]",
            )}
            key={index}
          >
            <img
              src={badge}
              className={includeDarkMode ? "dark:hidden block" : "block"}
              alt={_({
                id: "DmyGvx",
                values: {
                  name,
                },
              })}
            />
            <img
              src={darkBadge}
              className={includeDarkMode ? "dark:block hidden" : "hidden"}
              alt={_({
                id: "DmyGvx",
                values: {
                  name,
                },
              })}
            />
          </div>
        ))}
      </div>
    </Stack>
  );
}
