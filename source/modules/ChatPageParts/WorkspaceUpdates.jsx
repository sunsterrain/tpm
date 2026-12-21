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
import { WorkspaceChangelogAllUpdatesLink } from "../components/links/WorkspaceChangelogAllUpdatesLink.jsx";
import { ScreenReaderOnly } from "../components/text/Text.jsx";
import { WorkspaceChangelogUpdateList } from "../components/layout/WorkspaceChangelogUpdateList.jsx";
import { WorkspaceChangelogRetryButton } from "../components/buttons/WorkspaceChangelogRetryButton.jsx";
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
      <WorkspaceChangelogAllUpdatesLink
        href={homeURL ?? void 0}
        aria-disabled={homeURL ? void 0 : "true"}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Trans id="z7oe7-" />
        <ArrowUpRightIcon
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
        />
      </WorkspaceChangelogAllUpdatesLink>
    );
  return (
    <div className="flex min-h-0 flex-col">
      <div className="shrink-0 px-4 pb-2 pt-3.5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
          <Trans id="3ePd3I" />
        </h2>
      </div>
      <div
        ref={divRef}
        tabIndex={-1}
        aria-busy={isMissing}
        className="custom-scrollbar min-h-0 overflow-y-auto px-1.5 pb-1.5 focus:outline-none"
      >
        <div className="relative grid grid-cols-1">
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
              <ScreenReaderOnly role="status">
                <Trans id="Z3FXyt" />
              </ScreenReaderOnly>
            ) : matches ? (
              <WorkspaceChangelogUpdateList>
                {updates.map((update) => (
                  <li
                    data-element-id="workspace-changelog-update-item"
                    data-element-key={update.id}
                    key={update.id}
                  >
                    <WorkspaceChangelogUpdateLinkView update={update} />
                  </li>
                ))}
              </WorkspaceChangelogUpdateList>
            ) : error ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/5 text-slate-500 dark:bg-white/10 dark:text-slate-400">
                  <CloudOffIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p
                  role="alert"
                  className="mt-3 text-sm text-slate-600 dark:text-slate-300"
                >
                  <Trans id="V0dXB5" />
                </p>
                <WorkspaceChangelogRetryButton
                  type="button"
                  onClick={() => {
                    divRef.current?.focus();
                    onRetry();
                  }}
                >
                  <Trans id="6gRgw8" />
                </WorkspaceChangelogRetryButton>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/5 text-slate-500 dark:bg-white/10 dark:text-slate-400">
                  <NewspaperIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  <Trans id="xwh17S" />
                </p>
              </div>
            )}
          </div>
        </div>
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
    </div>
  );
}
