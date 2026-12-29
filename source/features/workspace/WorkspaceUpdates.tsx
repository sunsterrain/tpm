import { type ComponentProps, type RefObject, useRef } from "react";
import { ArrowUpRightCurvedIcon } from "../../shared/icons/ArrowUpRightCurvedIcon.tsx";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { CloudOffIcon } from "../../shared/icons/CloudOffIcon.tsx";
import { NewspaperIcon } from "../../shared/icons/NewspaperIcon.tsx";
import { NewVersionAlert } from "./NewVersionAlert.tsx";
import { Trans } from "@lingui/react";
import { MessageSkeleton } from "../chat/conversation/MessageSkeleton.tsx";
import { WorkspaceChangelogUpdateLink } from "./WorkspaceChangelogUpdateLink.tsx";

import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";

import { CenteredFeedMessage } from "./ui/CenteredFeedMessage.tsx";
import { UpdateIconBadge } from "./ui/UpdateIconBadge.tsx";

interface WorkspaceUpdatesFeedProps {
  isMessageSkeletonOpen: boolean;
  hasUpdates: boolean;
  updates: any[];
  error: boolean;
  divRef: RefObject<HTMLDivElement | null>;
  onRetry: () => void;
}

function WorkspaceUpdatesFeed({
  isMessageSkeletonOpen,
  hasUpdates,
  updates,
  error,
  divRef,
  onRetry,
}: WorkspaceUpdatesFeedProps) {
  if (isMessageSkeletonOpen)
    return (
      <ScreenReaderText role="status">
        <Trans id="Loading..." />
      </ScreenReaderText>
    );
  if (hasUpdates)
    return (
      <ol data-element-id="workspace-changelog-update-list" className="space-y-0.5">
        {updates.map((update) => (
          <li
            data-element-id="workspace-changelog-update-item"
            data-element-key={update.id}
            key={update.id}
          >
            <WorkspaceChangelogUpdateLink update={update} />
          </li>
        ))}
      </ol>
    );
  if (error)
    return (
      <CenteredFeedMessage>
        <UpdateIconBadge>
          <CloudOffIcon className="w-5 h-5" aria-hidden="true" />
        </UpdateIconBadge>
        <p role="alert" className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          <Trans id="Unable to load the latest updates." />
        </p>
        <WorkspaceChangelogRetryButton
          data-element-id="workspace-changelog-retry-button"
          type="button"
          onClick={() => {
            divRef.current?.focus();
            onRetry();
          }}
        >
          <Trans id="Retry" />
        </WorkspaceChangelogRetryButton>
      </CenteredFeedMessage>
    );
  return (
    <CenteredFeedMessage>
      <UpdateIconBadge>
        <NewspaperIcon className="w-5 h-5" aria-hidden="true" />
      </UpdateIconBadge>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
        <Trans id="No updates yet." />
      </p>
    </CenteredFeedMessage>
  );
}

interface WorkspaceUpdatesProps {
  updates: any[];
  homeURL: string;
  loading: boolean;
  error: boolean;
  onRetry: () => void;
  newVersionAvailable: boolean;
}

export function WorkspaceUpdates({
  updates,
  homeURL,
  loading,
  error,
  onRetry,
  newVersionAvailable,
}: WorkspaceUpdatesProps) {
  const divRef = useRef<HTMLDivElement | null>(null);
  const hasUpdates = updates.length > 0;
  const isMessageSkeletonOpen = loading && !hasUpdates;
  const aElement = (
    <WorkspaceChangelogAllUpdatesLink
      data-element-id="workspace-changelog-all-updates-link"
      href={homeURL ?? undefined}
      aria-disabled={homeURL ? undefined : "true"}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Trans id="See changelog" />
      <UpdateLinkArrow aria-hidden="true" />
    </WorkspaceChangelogAllUpdatesLink>
  );
  return (
    <div className="flex flex-col min-h-0">
      <div className="shrink-0 px-4 pb-2 pt-3.5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
          <Trans id="What's new" />
        </h2>
      </div>
      <div
        className="custom-scrollbar min-h-0 overflow-y-auto px-1.5 pb-1.5 focus:outline-none"
        ref={divRef}
        tabIndex={-1}
        aria-busy={isMessageSkeletonOpen}
      >
        <div className="grid grid-cols-1 relative">
          <MessageSkeleton
            visible={isMessageSkeletonOpen}
            className={
              isMessageSkeletonOpen ? "col-start-1 row-start-1" : "absolute inset-0 overflow-hidden"
            }
          />
          <div
            className={`flex flex-col transition-opacity duration-300 col-start-1 row-start-1 motion-reduce:transition-none ${isMessageSkeletonOpen ? "opacity-0" : "opacity-100"}`}
          >
            <WorkspaceUpdatesFeed
              isMessageSkeletonOpen={isMessageSkeletonOpen}
              hasUpdates={hasUpdates}
              updates={updates}
              error={error}
              divRef={divRef}
              onRetry={onRetry}
            />
          </div>
        </div>
      </div>
      {newVersionAvailable ? (
        <div className="shrink-0 border-t border-slate-200 p-1.5 dark:border-white/10">
          <NewVersionAlert>{aElement}</NewVersionAlert>
        </div>
      ) : (
        <div className="shrink-0 border-t border-slate-200 px-4 py-3 dark:border-white/10">
          {aElement}
        </div>
      )}
    </div>
  );
}

function WorkspaceChangelogAllUpdatesLink(props: ComponentProps<"a">) {
  return (
    <a
      className="text-blue-600 dark:text-blue-400 inline-flex items-center focus-visible:outline-offset-2 focus-visible:outline-blue-500 text-sm font-medium gap-1 rounded-md transition-colors hover:text-blue-700 group aria-disabled:cursor-default aria-disabled:opacity-50 dark:hover:text-blue-300"
      {...props}
    />
  );
}

function UpdateLinkArrow(props: ComponentProps<typeof ArrowUpRightCurvedIcon>) {
  return (
    <ArrowUpRightCurvedIcon
      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
      {...props}
    />
  );
}

function WorkspaceChangelogRetryButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-lg font-medium transition-colors text-sm px-3 py-1.5 cursor-default text-blue-600 dark:text-blue-400 focus-visible:outline-blue-500 mt-2 hover:bg-blue-600/10 dark:hover:bg-blue-400/10"
      {...props}
    />
  );
}
