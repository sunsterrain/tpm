import { changelogSkeletonRows } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function VisibleView({ visible, className }) {
  let joinClassNamesResult = joinClassNames(
    "rounded-full bg-slate-900/[0.08] dark:bg-white/[0.08]",
    visible ? "animate-skeleton-shimmer" : "",
  );
  return (
    <div
      aria-hidden="true"
      className={joinClassNames(
        className,
        "pointer-events-none space-y-0.5 transition-opacity duration-300 motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      {changelogSkeletonRows.map((changelogSkeletonRow) => (
        <Stack px="2.5" py="2" key={changelogSkeletonRow.id}>
          <Stack layout="row" align="start" justify="between" gap="3">
            <Stack minZero grow>
              <Stack layout="row" className="h-5" align="center">
                <Text
                  fullWidth
                  className={joinClassNames("h-3", joinClassNamesResult)}
                />
              </Stack>
              <Stack layout="row" className="h-5" align="center">
                <span
                  className={joinClassNames(
                    joinClassNamesResult,
                    "h-3",
                    changelogSkeletonRow.titleWidth,
                  )}
                />
              </Stack>
            </Stack>
            <Stack layout="row" className="h-5" noShrink align="center">
              <span
                className={joinClassNames(joinClassNamesResult, "h-2.5 w-9")}
              />
            </Stack>
          </Stack>
          <Stack
            mt="0.5"
            layout="row"
            className="h-[18px]"
            align="center"
            gap="1.5"
          >
            <span
              className={joinClassNames(
                joinClassNamesResult,
                "h-4 w-12 shrink-0",
              )}
            />
            <span
              className={joinClassNames(
                joinClassNamesResult,
                "h-2",
                changelogSkeletonRow.summaryWidth,
              )}
            />
          </Stack>
        </Stack>
      ))}
    </div>
  );
}
