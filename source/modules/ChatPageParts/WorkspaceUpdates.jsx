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
export function WorkspaceUpdates({
  updates,
  homeURL,
  loading,
  error,
  onRetry,
  newVersionAvailable,
}) {
  let divRef = React.useRef(null),
    l = updates.length > 0,
    o = loading && !l,
    d = (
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
    <div className="flex min-h-0 flex-col">
      <div className="shrink-0 px-4 pb-2 pt-3.5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
          <Trans id="3ePd3I" />
        </h2>
      </div>
      <div
        ref={divRef}
        tabIndex={-1}
        aria-busy={o}
        className="custom-scrollbar min-h-0 overflow-y-auto px-1.5 pb-1.5 focus:outline-none"
      >
        <div className="relative grid grid-cols-1">
          <VisibleView
            visible={o}
            className={
              o ? "col-start-1 row-start-1" : "absolute inset-0 overflow-hidden"
            }
          />
          <div
            className={joinClassNames(
              "col-start-1 row-start-1 flex flex-col transition-opacity duration-300 motion-reduce:transition-none",
              o ? "opacity-0" : "opacity-100",
            )}
          >
            {o ? (
              <span role="status" className="sr-only">
                <Trans id="Z3FXyt" />
              </span>
            ) : l ? (
              <ol
                data-element-id="workspace-changelog-update-list"
                className="space-y-0.5"
              >
                {updates.map((e) => (
                  <li
                    data-element-id="workspace-changelog-update-item"
                    data-element-key={e.id}
                    key={e.id}
                  >
                    <WorkspaceChangelogUpdateLinkView update={e} />
                  </li>
                ))}
              </ol>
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
                <button
                  data-element-id="workspace-changelog-retry-button"
                  type="button"
                  onClick={() => {
                    divRef.current?.focus();
                    onRetry();
                  }}
                  className="mt-2 cursor-default rounded-lg px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-600/10 focus-visible:outline-blue-500 dark:text-blue-400 dark:hover:bg-blue-400/10"
                >
                  <Trans id="6gRgw8" />
                </button>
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
          <NewVersionAlertView>{d}</NewVersionAlertView>
        </div>
      ) : (
        <div className="shrink-0 border-t border-slate-200 px-4 py-3 dark:border-white/10">
          {d}
        </div>
      )}
    </div>
  );
}
