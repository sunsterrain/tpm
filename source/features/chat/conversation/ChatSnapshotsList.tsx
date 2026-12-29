import { Button } from "../../../shared/ui/Button.tsx";

import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ChatSnapshot } from "../../../shared/types";
import { CloudFilledIcon } from "../../../shared/icons/CloudFilledIcon.tsx";
import { useEffect, useState, type MouseEventHandler } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { SnapshotErrorTranslations } from "../../../i18n/SnapshotErrorTranslations.ts";
import { formatBytes } from "../../../shared/utils/text.ts";
import { resolveApiOrigin } from "../../../services/api/appUrls.ts";
import { isAnonymousCloudUser } from "../../plugins/toolboxHelpers.ts";
import { useHostedUser } from "../../account/HostedUserProvider.tsx";
import Cookies from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { ErrorMessage } from "../../../shared/ui/ErrorMessage.tsx";

import { CenteredEmptyState } from "../ui/CenteredEmptyState.tsx";
import { SnapshotLoadingSpinner } from "../ui/SnapshotLoadingSpinner.tsx";

interface ChatSnapshotsListProps {
  chatID: string | undefined;
  onRequestCloudLogin: MouseEventHandler<HTMLButtonElement> | null;
  onViewSnapshot: (snapshotID: string) => void;
}

export function ChatSnapshotsList({
  chatID,
  onRequestCloudLogin,
  onViewSnapshot,
}: ChatSnapshotsListProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [snapshots, setSnapshots] = useState<ChatSnapshot[]>([]);
  const { cloudTokenPayload } = useHostedUser();
  const hasCloudTokenPayload = !!cloudTokenPayload;
  useEffect(() => {
    if (hasCloudTokenPayload && chatID) {
      (async () => {
        try {
          let response;
          setIsLoading(true);
          setErrorMessage("");
          const cloudToken = Cookies.get("typingmindcloud_token");
          const apiOrigin = isAnonymousCloudUser() ? "" : resolveApiOrigin();
          try {
            response = await fetch(apiOrigin + `/api/sync-v2/chats/${chatID}/snapshots`, {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + cloudToken,
              },
            });
          } catch (error) {
            setSnapshots([]);
            return;
          }
          if (response.status === 404) {
            setSnapshots([]);
            return;
          }
          if (response.status >= 400) {
            const responseData = await response.json();
            const translatedError = SnapshotErrorTranslations(responseData.error);
            if (translatedError) {
              setErrorMessage(i18n._(translatedError));
              return;
            }
            setErrorMessage(responseData.userMessage || i18n._(somethingWentWrongMessage as any));
            return;
          }
          if (!response.ok) {
            setErrorMessage(i18n._(somethingWentWrongMessage as any));
            return;
          }
          const responseData = await response.json();
          setSnapshots(responseData.snapshots || []);
        } catch (error) {
          setErrorMessage(i18n._(somethingWentWrongMessage as any));
          console.error(error);
        } finally {
          setIsLoading(false);
        }
      })();
    }
  }, [chatID, hasCloudTokenPayload]);
  if (!hasCloudTokenPayload) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
        <div className="bg-slate-100 dark:bg-white/10 p-4 rounded-full">
          <CloudFilledIcon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
        </div>
        <div className="space-y-2">
          <p className="font-medium text-slate-900 dark:text-white">
            <Trans id="Cloud Sync Required" />
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
            <Trans id="Login with Cloud Sync to store backup and access chat history snapshots." />
          </p>
        </div>
        {onRequestCloudLogin ? (
          <Button
            variant="primaryFlat"
            className="rounded-lg font-medium transition-colors text-sm px-4 py-2"
            data-element-id="chat-snapshots-cloud-login-button"
            type="button"
            onClick={onRequestCloudLogin}
          >
            <Trans id="Login to Cloud Sync" />
          </Button>
        ) : null}
      </div>
    );
  }
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <SnapshotLoadingSpinner />
      </div>
    );
  }
  if (errorMessage) {
    return (
      <CenteredEmptyState>
        <ErrorMessage>{errorMessage}</ErrorMessage>
      </CenteredEmptyState>
    );
  }
  if (snapshots.length === 0) {
    return (
      <CenteredEmptyState>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          <Trans id="No snapshots available for this chat yet." />
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          <Trans id="Snapshots are automatically created when you sync your chats and kept for 30 days." />
        </p>
      </CenteredEmptyState>
    );
  }
  return (
    <div className="space-y-2">
      <div className="text-slate-500 dark:text-slate-400 text-sm px-2">
        <Trans
          id="{0, plural, one {# snapshot available} other {# snapshots available}}"
          values={{
            0: snapshots.length,
          }}
        />
      </div>
      <div
        className="flex flex-col overflow-y-auto divide-y divide-slate-900/5 dark:divide-white/5 max-h-[300px]"
        data-element-id="chat-snapshots-list"
      >
        {snapshots.map((snapshot) => (
          <div
            className="flex justify-between items-center py-2 px-2 gap-4 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg transition-colors"
            data-element-id="chat-snapshots-item"
            data-element-key={snapshot.id}
            key={snapshot.id}
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0 flex-1 text-sm">
              <span className="text-slate-900 dark:text-white shrink-0">
                {new Date(snapshot.createdAt).toLocaleString()}
              </span>
              <span className="text-slate-400 dark:text-slate-500">•</span>
              <span className="text-slate-500 dark:text-slate-400">
                <Trans
                  id="{0, plural, one {# message} other {# messages}}"
                  values={{
                    0: snapshot.messagesCount || 0,
                  }}
                />
              </span>
              <span className="text-slate-400 dark:text-slate-500">•</span>
              <span className="text-slate-500 dark:text-slate-400">
                {formatBytes(snapshot.size || 0)}
              </span>
            </div>
            <LinkButton
              variant="linkHover"
              className="font-medium transition-colors text-sm shrink-0 dark:hover:text-blue-300"
              data-element-id="chat-snapshots-view-button"
              type="button"
              onClick={() => onViewSnapshot?.(snapshot.id)}
            >
              <Trans id="View" />
            </LinkButton>
          </div>
        ))}
      </div>
    </div>
  );
}
