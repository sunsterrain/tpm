import { CloudOffIcon } from "../icons/CloudOffAndGridIcons.jsx";
import * as React from "react";
import {
  ArrowUpRightIcon,
  NewspaperIcon,
  NewVersionAlertView,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { VisibleView } from "./VisibleView.jsx";
import { WorkspaceChangelogUpdateLinkView } from "./WorkspaceChangelogUpdateLinkView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function WorkspaceUpdates({
  updates,
  homeURL,
  loading,
  error,
  onRetry,
  newVersionAvailable,
}) {
  let divRef = React.useRef(null),
    matches = updates.length > 0,
    isMissing = loading && !matches,
    value = (
      <a
        data-element-id="workspace-changelog-all-updates-link"
        href={homeURL ?? void 0}
        aria-disabled={homeURL ? void 0 : "true"}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-1 rounded-md text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline-blue-500 focus-visible:outline-offset-2 aria-disabled:cursor-default aria-disabled:opacity-50 dark:text-blue-400 dark:hover:text-blue-300"
      >
        <Trans id="z7oe7-" />
        <ArrowUpRightIcon
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
        />
      </a>
    );
  return (
    <Stack layout="column" className="min-h-0">
      <div className="shrink-0 px-4 pb-2 pt-3.5">
        <Text as="h2" tone="strong" scale="sm" weight="semibold">
          <Trans id="3ePd3I" />
        </Text>
      </div>
      <div
        ref={divRef}
        tabIndex={-1}
        aria-busy={isMissing}
        className="custom-scrollbar min-h-0 overflow-y-auto px-1.5 pb-1.5 focus:outline-none"
      >
        <Stack layout="grid" position="relative" className="grid-cols-1">
          <VisibleView
            visible={isMissing}
            className={
              isMissing
                ? "col-start-1 row-start-1"
                : "absolute inset-0 overflow-hidden"
            }
          />
          <div
            className={joinClassNames(
              "col-start-1 row-start-1 flex flex-col transition-opacity duration-300 motion-reduce:transition-none",
              isMissing ? "opacity-0" : "opacity-100",
            )}
          >
            {isMissing ? (
              <Text as="span" role="status" srOnly>
                <Trans id="Z3FXyt" />
              </Text>
            ) : matches ? (
              <ol
                data-element-id="workspace-changelog-update-list"
                className="space-y-0.5"
              >
                {updates.map((update) => (
                  <li
                    data-element-id="workspace-changelog-update-item"
                    data-element-key={update.id}
                    key={update.id}
                  >
                    <WorkspaceChangelogUpdateLinkView update={update} />
                  </li>
                ))}
              </ol>
            ) : error ? (
              <Stack
                layout="column"
                align="center"
                justify="center"
                grow
                textAlign="center"
                className="px-6"
              >
                <Text
                  as="span"
                  tone="soft"
                  layout="row"
                  rounded="full"
                  className="h-10 w-10 justify-center bg-slate-900/5 dark:bg-white/10"
                >
                  <CloudOffIcon className="h-5 w-5" aria-hidden="true" />
                </Text>
                <p
                  role="alert"
                  className="mt-3 text-sm text-slate-600 dark:text-slate-300"
                >
                  <Trans id="V0dXB5" />
                </p>
                <Button
                  data-element-id="workspace-changelog-retry-button"
                  type="button"
                  onClick={() => {
                    divRef.current?.focus();
                    onRetry();
                  }}
                  rounded="lg"
                  weight="medium"
                  transition="colors"
                  scale="sm"
                  padding="compact"
                  cursor="default"
                  className="mt-2 text-blue-600 hover:bg-blue-600/10 focus-visible:outline-blue-500 dark:text-blue-400 dark:hover:bg-blue-400/10"
                >
                  <Trans id="6gRgw8" />
                </Button>
              </Stack>
            ) : (
              <Stack
                layout="column"
                align="center"
                justify="center"
                grow
                textAlign="center"
                className="px-6"
              >
                <Text
                  as="span"
                  tone="soft"
                  layout="row"
                  rounded="full"
                  className="h-10 w-10 justify-center bg-slate-900/5 dark:bg-white/10"
                >
                  <NewspaperIcon className="h-5 w-5" aria-hidden="true" />
                </Text>
                <Text as="p" tone="soft" scale="sm" className="mt-3">
                  <Trans id="xwh17S" />
                </Text>
              </Stack>
            )}
          </div>
        </Stack>
      </div>
      {newVersionAvailable ? (
        <div className="shrink-0 border-t border-slate-200 p-1.5 dark:border-white/10">
          <NewVersionAlertView>{value}</NewVersionAlertView>
        </div>
      ) : (
        <div className="shrink-0 border-t border-slate-200 px-4 py-3 dark:border-white/10">
          {value}
        </div>
      )}
    </Stack>
  );
}
