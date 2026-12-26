import { changelogSkeletonRows } from "../../workspace/changelogSkeletonRows.ts";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { ChangelogSkeletonList } from "./ChangelogSkeletonList.jsx";

export function MessageSkeleton({ visible, className }) {
  const combinedClassName = joinClassNames(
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
              <Row h="5">
                <Text fullWidth h="3" className={combinedClassName} />
              </Row>
              <Row h="5">
                <Text
                  h="3"
                  className={joinClassNames(
                    combinedClassName,
                    changelogSkeletonRow.titleWidth,
                  )}
                />
              </Row>
            </Stack>
            <Row h="5" noShrink>
              <Text h="2.5" w="9" className={combinedClassName} />
            </Row>
          </SplitRow>
          <Row mt="0.5" h="18px" gap="1.5">
            <Text noShrink w="12" h="4" className={combinedClassName} />
            <Text
              h="2"
              className={joinClassNames(
                combinedClassName,
                changelogSkeletonRow.summaryWidth,
              )}
            />
          </Row>
        </Stack>
      ))}
    </ChangelogSkeletonList>
  );
}
