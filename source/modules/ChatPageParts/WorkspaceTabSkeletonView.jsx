import {
  DynamicImportReloadButtonView,
  skeletonBlockClasses,
} from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
export function WorkspaceTabSkeletonView({ tab, error, pastDelay }) {
  if (error)
    return (
      <DynamicImportReloadButtonView error={error} pastDelay={pastDelay} />
    );
  if (!pastDelay) return null;
  let value = ["agents", "prompts", "plugins"].includes(tab),
    value2 = ["settings", "test"].includes(tab),
    matches = tab === "teams";
  return (
    <Stack
      aria-busy="true"
      data-element-id="workspace-tab-skeleton"
      fullHeight
      fullWidth
      overflow="hidden"
      padding="6"
    >
      <div
        aria-hidden="true"
        className={`space-y-6 motion-safe:animate-pulse ${value2 ? "max-w-4xl" : ""}`}
      >
        <div
          className={
            matches
              ? "mx-auto flex max-w-xl flex-col items-center gap-4 py-8"
              : "flex flex-wrap items-start justify-between gap-4"
          }
        >
          <Stack
            space="3"
            fullWidth
            className={`max-w-md ${matches ? "flex flex-col items-center" : ""}`}
          >
            <div className={`${skeletonBlockClasses} h-8 w-40`} />
            <div className={`${skeletonBlockClasses} h-3 w-full`} />
          </Stack>
          <div className={`${skeletonBlockClasses} h-9 w-28 shrink-0`} />
        </div>
        {matches ? (
          <ResponsiveGrid
            columns={{
              sm: 3,
            }}
            gap={4}
            className="mx-auto max-w-4xl"
          >
            {[0, 1, 2].map((item) => (
              <Stack
                space="5"
                rounded="xl"
                bordered
                className="border-slate-200"
                padding="6"
                extraClassName="dark:border-white/10"
                key={item}
              >
                <div className={`${skeletonBlockClasses} h-10 w-10`} />
                <div className={`${skeletonBlockClasses} h-4 w-3/4`} />
                <div className={`${skeletonBlockClasses} h-3 w-full`} />
                <div className={`${skeletonBlockClasses} h-3 w-2/3`} />
              </Stack>
            ))}
          </ResponsiveGrid>
        ) : (
          <ReactJsxRuntime.Fragment>
            <Stack layout="row" gap="3">
              <div className={`${skeletonBlockClasses} h-9 w-full max-w-sm`} />
              <div className={`${skeletonBlockClasses} h-9 w-20 shrink-0`} />
            </Stack>
            <Stack layout="row" gap="6">
              {tab === "models" ? (
                <Stack
                  hidden
                  className="w-60"
                  noShrink
                  space="5"
                  extraClassName="lg:block"
                >
                  {[0, 1, 2, 3, 4, 5].map((item) => (
                    <Stack layout="row" align="center" gap="3" key={item}>
                      <div
                        className={`${skeletonBlockClasses} h-8 w-8 shrink-0 rounded-full`}
                      />
                      <div className={`${skeletonBlockClasses} h-3 w-28`} />
                    </Stack>
                  ))}
                </Stack>
              ) : null}
              <Stack
                grow
                minZero
                className={`${value ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" : "space-y-3"}`}
              >
                {[0, 1, 2, 3, 4, 5].map((item) => (
                  <Stack
                    layout="row"
                    align="start"
                    gap="4"
                    rounded="xl"
                    bordered
                    className="border-slate-200"
                    padding="4"
                    extraClassName="dark:border-white/10"
                    key={item}
                  >
                    {value2 ? null : (
                      <div
                        className={`${skeletonBlockClasses} h-10 w-10 shrink-0 rounded-lg`}
                      />
                    )}
                    <Stack minZero grow space="3" py="1">
                      <div
                        className={`${skeletonBlockClasses} h-3 w-2/3 max-w-48`}
                      />
                      <div
                        className={`${skeletonBlockClasses} h-2.5 w-full max-w-sm`}
                      />
                      {value ? (
                        <div
                          className={`${skeletonBlockClasses} h-2.5 w-3/4`}
                        />
                      ) : null}
                    </Stack>
                    {value2 ? (
                      <div
                        className={`${skeletonBlockClasses} h-6 w-10 shrink-0 rounded-full`}
                      />
                    ) : null}
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </ReactJsxRuntime.Fragment>
        )}
      </div>
    </Stack>
  );
}
