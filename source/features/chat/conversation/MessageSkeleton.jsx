import { changelogSkeletonRows } from "../../workspace/changelogSkeletonRows.js";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { ChangelogSkeletonList } from "./ChangelogSkeletonList.jsx";

export function MessageSkeleton({ visible, className }) {
  const joinClassNamesResult = joinClassNames(
    "rounded-full bg-slate-900/[0.08] dark:bg-white/[0.08]",
    visible ? "animate-skeleton-shimmer" : "",
  );
  return (
    <ChangelogSkeletonList
      aria-hidden="true"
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
    </ChangelogSkeletonList>
  );
}
