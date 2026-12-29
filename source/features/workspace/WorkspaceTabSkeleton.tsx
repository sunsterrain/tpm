import { TabSkeletonItems } from "./WorkspaceTabSkeletonElements.tsx";
import { TabSkeletonHeader } from "./WorkspaceTabSkeletonElements.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { DynamicImportReloadButton } from "./DynamicImportReloadButton.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import {
  SkeletonCard,
  SkeletonListRow,
  SkeletonSidebar,
  SkeletonTextGroup,
  WorkspaceTabSkeletonSection,
} from "./WorkspaceTabSkeletonElements.tsx";

interface WorkspaceTabSkeletonProps {
  tab: string;
  error: Error;
  pastDelay: boolean;
}

export function WorkspaceTabSkeleton({ tab, error, pastDelay }: WorkspaceTabSkeletonProps) {
  if (error) return <DynamicImportReloadButton error={error} pastDelay={pastDelay} />;
  if (!pastDelay) return null;
  const isGridTab = ["agents", "prompts", "plugins"].includes(tab);
  const isFormTab = ["settings", "test"].includes(tab);
  const isTeamsTab = tab === "teams";
  return (
    <WorkspaceTabSkeletonSection aria-busy="true" data-element-id="workspace-tab-skeleton">
      <Box
        aria-hidden="true"
        space="6"
        maxWidth={isFormTab ? "4xl" : undefined}
        className="motion-safe:animate-pulse"
      >
        <TabSkeletonHeader isTeamsTab={isTeamsTab}>
          <Stack
            space="3"
            fullWidth
            maxWidth="md"
            layout={isTeamsTab ? "column" : undefined}
            align={isTeamsTab ? "center" : undefined}
          >
            <Box fill="slate-200/70 | white/10" rounded="md" h="8" w="40" />
            <Box fill="slate-200/70 | white/10" fullWidth rounded="md" h="3" />
          </Stack>
          <Box fill="slate-200/70 | white/10" noShrink rounded="md" h="9" w="28" />
        </TabSkeletonHeader>
        {isTeamsTab ? (
          <ResponsiveGrid
            columns={{
              sm: 3,
            }}
            gap={4}
            mx="auto"
            maxWidth="4xl"
          >
            {[0, 1, 2].map((item) => (
              <SkeletonCard key={item}>
                <Box fill="slate-200/70 | white/10" box="10" rounded="md" />
                <Box fill="slate-200/70 | white/10" rounded="md" h="4" w="3/4" />
                <Box fill="slate-200/70 | white/10" fullWidth rounded="md" h="3" />
                <Box fill="slate-200/70 | white/10" rounded="md" h="3" w="2/3" />
              </SkeletonCard>
            ))}
          </ResponsiveGrid>
        ) : (
          <>
            <Row gap="3" align="none">
              <Box fill="slate-200/70 | white/10" fullWidth rounded="md" maxWidth="sm" h="9" />
              <Box fill="slate-200/70 | white/10" noShrink rounded="md" h="9" w="20" />
            </Row>
            <Row gap="6" align="none">
              {tab === "models" ? (
                <SkeletonSidebar>
                  {[0, 1, 2, 3, 4, 5].map((item) => (
                    <Row gap="3" key={item}>
                      <Box
                        fill="slate-200/70 | white/10"
                        box="8"
                        noShrink
                        rounded="full"
                        className="rounded-md"
                      />
                      <Box fill="slate-200/70 | white/10" rounded="md" h="3" w="28" />
                    </Row>
                  ))}
                </SkeletonSidebar>
              ) : null}
              <TabSkeletonItems isGridTab={isGridTab}>
                {[0, 1, 2, 3, 4, 5].map((item) => (
                  <SkeletonListRow key={item}>
                    {isFormTab ? null : (
                      <Box
                        fill="slate-200/70 | white/10"
                        box="10"
                        noShrink
                        rounded="lg"
                        className="rounded-md"
                      />
                    )}
                    <SkeletonTextGroup>
                      <Box
                        fill="slate-200/70 | white/10"
                        rounded="md"
                        maxWidth="48"
                        h="3"
                        w="2/3"
                      />
                      <Box
                        fill="slate-200/70 | white/10"
                        fullWidth
                        rounded="md"
                        maxWidth="sm"
                        h="2.5"
                      />
                      {isGridTab ? (
                        <Box fill="slate-200/70 | white/10" rounded="md" h="2.5" w="3/4" />
                      ) : null}
                    </SkeletonTextGroup>
                    {isFormTab ? (
                      <Box
                        fill="slate-200/70 | white/10"
                        noShrink
                        rounded="full"
                        h="6"
                        w="10"
                        className="rounded-md"
                      />
                    ) : null}
                  </SkeletonListRow>
                ))}
              </TabSkeletonItems>
            </Row>
          </>
        )}
      </Box>
    </WorkspaceTabSkeletonSection>
  );
}
