import { type ComponentProps, type SetStateAction, useEffect, useState } from "react";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { RefreshIcon } from "../../../shared/icons/RefreshIcon.tsx";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { SnapshotErrorTranslations } from "../../../i18n/SnapshotErrorTranslations.ts";
import { resolveApiOrigin } from "../../../services/api/appUrls.ts";
import { isAnonymousCloudUser } from "../../plugins/toolboxHelpers.ts";
import Cookies from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { CharacterSummary } from "../../agents/CharacterSummary.tsx";

import { ErrorMessage } from "../../../shared/ui/ErrorMessage.tsx";

import { MobileOnlyText } from "../../../shared/ui/common/MobileOnlyText.tsx";

import { SnapshotLoadingSpinner } from "../ui/SnapshotLoadingSpinner.tsx";

import type { Chat, ToolCall } from "../../../shared/types";

function ChatSnapshotColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10"
      {...props}
    />
  );
}

interface SnapshotContentProps {
  isLoading: boolean;
  errorMessage: string | null;
  chat: Chat;
}

function SnapshotContent({ isLoading, errorMessage, chat }: SnapshotContentProps) {
  if (isLoading)
    return (
      <div className="flex items-center justify-center py-16">
        <SnapshotLoadingSpinner />
      </div>
    );
  if (errorMessage)
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
        <ErrorMessage>{errorMessage}</ErrorMessage>
      </div>
    );
  if (chat) return <CharacterSummary chat={chat} showThinkingBlock={true} />;
  return null;
}

interface ChatSnapshotViewerDialogProps {
  open: boolean | ToolCall;
  setOpen: (value: boolean | SetStateAction<boolean>) => void;
  chatID: string;
  snapshotID: string | null;
  onRestore: (value: string) => void;
}

export function ChatSnapshotViewerDialog({
  open,
  setOpen,
  chatID,
  snapshotID,
  onRestore,
}: ChatSnapshotViewerDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<any>(null);
  useEffect(() => {
    if (open && chatID && snapshotID) {
      (async () => {
        try {
          setIsLoading(true);
          setErrorMessage("");
          setSnapshot(null);
          const cloudToken = Cookies.get("typingmindcloud_token");
          const apiOrigin = isAnonymousCloudUser() ? "" : resolveApiOrigin();
          const response = await fetch(
            apiOrigin + `/api/sync-v2/chats/${chatID}/snapshots/${snapshotID}`,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + cloudToken,
              },
            },
          );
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
          setSnapshot(responseData.snapshot);
        } catch (error) {
          setErrorMessage(i18n._(somethingWentWrongMessage as any));
          console.error(error);
        } finally {
          setIsLoading(false);
        }
      })();
    }
  }, [open, chatID, snapshotID]);
  const chat = snapshot?.data;
  const localeString = snapshot?.createdAt ? new Date(snapshot.createdAt).toLocaleString() : "";
  return (
    <AppDialog
      data-element-id="chat-snapshot-viewer-dialog"
      open={open}
      setOpen={setOpen}
      size="3xl"
      position="top"
      showCloseButton={false}
    >
      <div className="flex flex-col h-[80vh]">
        <ChatSnapshotColumn>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">
              <Trans id="Chat Snapshot" />
            </h2>
            {localeString ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">{localeString}</p>
            ) : null}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <ThemedButton
              data-element-id="chat-snapshot-viewer-clone-button"
              theme="slate"
              onClick={() => {
                setOpen(false);
                setTimeout(() => {
                  onRestore(chat);
                }, 300);
              }}
              disabled={!chat}
            >
              <RefreshIcon className="w-4 h-4" />
              <span className="hidden sm:inline">
                <Trans id="Restore as new chat" />
              </span>
              <MobileOnlyText>
                <Trans id="Clone" />
              </MobileOnlyText>
            </ThemedButton>
            <ThemedButton
              data-element-id="chat-snapshot-viewer-close-button"
              theme="transparent"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="Close" />
            </ThemedButton>
          </div>
        </ChatSnapshotColumn>
        <div className="flex-1 overflow-y-auto mt-4">
          <SnapshotContent isLoading={isLoading} errorMessage={errorMessage} chat={chat} />
        </div>
      </div>
    </AppDialog>
  );
}
