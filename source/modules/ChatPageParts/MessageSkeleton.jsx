import { changelogSkeletonRows } from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Box } from "../components/ui/Box.jsx";
export function MessageSkeleton({ visible, className }) {
  const joinClassNamesResult = joinClassNames(
    "rounded-full bg-slate-900/[0.08] dark:bg-white/[0.08]",
    visible ? "animate-skeleton-shimmer" : "",
  );
  return (
    <Box
      aria-hidden="true"
      space="0.5"
      transition="opacity"
      clickThrough
      duration="300"
      opacity={visible ? "full" : "none"}
      className={joinClassNames("motion-reduce:transition-none", className)}
    >
      {changelogSkeletonRows.map((changelogSkeletonRow) => (
        <Stack px="2.5" py="2" key={changelogSkeletonRow.id}>
          <SplitRow align="start" gap="3">
            <Stack minZero grow>
              <Row className="h-5">
                <Text
                  fullWidth
                  className={joinClassNames("h-3", joinClassNamesResult)}
                />
              </Row>
              <Row className="h-5">
                <span
                  className={joinClassNames(
                    joinClassNamesResult,
                    "h-3",
                    changelogSkeletonRow.titleWidth,
                  )}
                />
              </Row>
            </Stack>
            <Row className="h-5" noShrink>
              <span
                className={joinClassNames(joinClassNamesResult, "h-2.5 w-9")}
              />
            </Row>
          </SplitRow>
          <Row mt="0.5" className="h-[18px]" gap="1.5">
            <Text
              noShrink
              w="12"
              className={joinClassNames("h-4", joinClassNamesResult)}
            />
            <span
              className={joinClassNames(
                joinClassNamesResult,
                "h-2",
                changelogSkeletonRow.summaryWidth,
              )}
            />
          </Row>
        </Stack>
      ))}
    </Box>
  );
}
