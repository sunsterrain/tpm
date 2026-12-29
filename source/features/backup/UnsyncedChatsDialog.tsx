import type { Chat } from "../../shared/types";
import { ArrowUpIcon } from "../../shared/icons/ArrowUpIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { useLastRemindedUnsyncedChats } from "./syncPreferences.ts";
import { ModelAndProviderIcons } from "../models/ModelAndProviderIcons.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { chatStorage } from "../../services/storage/ChatStorage.ts";
import { useSession } from "../../services/sync/Session.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";

import { DialogButtonRow } from "../../shared/ui/layout/DialogButtonRow.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function UnsyncedChatsChatItem(props: ButtonProps) {
  return (
    <Button
      className="rounded-lg flex p-2 text-start group space-x-2 hover:bg-gray-100 dark:hover:bg-gray-600"
      {...props}
    />
  );
}

interface UnsyncedChatsDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onChatSelected: (chat: Chat) => void;
  onExportChats: (chatIDs: string[]) => void;
}

export function UnsyncedChatsDialog({
  open,
  setOpen,
  onChatSelected,
  onExportChats,
}: UnsyncedChatsDialogProps) {
  const { syncDetails } = useSession();
  const [, setLastRemindedUnsyncedChats] = useLastRemindedUnsyncedChats(0);
  const [loadedChats, setLoadedChats] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const unsyncedChats = syncDetails?.unsyncedChats;
  const unsyncedChatIDs = useMemo(
    () => (unsyncedChats || []).map(({ chatID }: { chatID: string }) => chatID),
    [unsyncedChats],
  );
  const chatIDSet = useMemo(
    () =>
      new Set(
        (unsyncedChats || [])
          .filter(({ reason }: { reason: any }) => reason === "too_large")
          .map(({ chatID }: { chatID: string }) => chatID),
      ),
    [unsyncedChats],
  );
  useEffect(() => {
    if (!open) return;
    let isCancelled = false;
    setIsLoading(true);
    setErrorMessage("");
    setLoadedChats([]);
    (async () => {
      try {
        const chats = await chatStorage.getChatsByIDs(unsyncedChatIDs || []);
        if (!isCancelled) {
          setLoadedChats(chats);
        }
      } catch (error) {
        console.error("Unable to load unsynced chats", error);
        if (!isCancelled) {
          setErrorMessage(i18n._("Unable to load chats. Please close this dialog and try again."));
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    })();
    return () => {
      isCancelled = true;
    };
  }, [unsyncedChatIDs, open]);
  const exportUnsyncedChats = async () => {
    setIsExporting(true);
    setErrorMessage("");
    try {
      await onExportChats(unsyncedChatIDs);
      setLastRemindedUnsyncedChats(Date.now());
    } catch (error) {
      console.error("Unable to export unsynced chats", error);
      setErrorMessage(
        i18n._("Unable to export these chats. Your local copies have not been changed."),
      );
    } finally {
      setIsExporting(false);
    }
  };
  const hasUnsyncedChats = loadedChats.length > 0;
  return (
    <AppDialog
      data-element-id="unsynced-chats-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <h2 className="text-center text-xl font-semibold">
        <Trans id="Chat Sync Failed" />
      </h2>
      <div className="mt-4">
        <Trans
          id="{0, plural, one {# chat could not be synced. Your local copy is still available.} other {# chats could not be synced. Your local copies are still available.}}"
          values={{
            0: unsyncedChatIDs?.length || 0,
          }}
        />
      </div>
      {errorMessage ? <p className="mt-2 text-red-500">{errorMessage}</p> : null}
      {unsyncedChatIDs?.length ? (
        <div className="mt-2">
          {isLoading ? (
            <div className="flex justify-center">
              <LoadingSpinner />
            </div>
          ) : (
            <div
              className="flex flex-col overflow-y-auto max-h-[50vh] overflow-x-hidden -mx-2"
              data-element-id="unsynced-chats-list"
            >
              {loadedChats.map((unsyncedChat) => (
                <UnsyncedChatsChatItem
                  data-element-id="unsynced-chats-chat-item"
                  data-element-key={unsyncedChat.chatID || unsyncedChat.id}
                  onClick={() => {
                    onChatSelected(unsyncedChat);
                    setOpen(false);
                  }}
                  key={unsyncedChat.chatID || unsyncedChat.id}
                >
                  <span>
                    <div className="h-9 w-9 flex-shrink-0 text-gray-300">
                      <ModelAndProviderIcons
                        size="medium"
                        model={unsyncedChat.model}
                        defaultURL={unsyncedChat.modelInfo?.iconUrl}
                      />
                    </div>
                  </span>
                  <span className="flex flex-col w-full min-w-0">
                    <span className="font-semibold truncate max-w-full">
                      {unsyncedChat.chatTitle || (
                        <i>
                          <Trans id="New Chat" />
                        </i>
                      )}
                    </span>
                    <span className="text-gray-500 break-words max-w-full">
                      {chatIDSet.has(unsyncedChat.chatID || unsyncedChat.id) ? (
                        <Trans id="This chat exceeds the sync size limit." />
                      ) : (
                        <Trans id="This chat contains data that cannot be saved to the cloud. Export a backup to keep a copy." />
                      )}
                    </span>
                  </span>
                </UnsyncedChatsChatItem>
              ))}
            </div>
          )}
        </div>
      ) : null}
      <DialogButtonRow className="mt-5 sm:mt-6">
        <ThemedButton
          data-element-id="close-modal-button"
          theme="light-slate"
          onClick={() => setOpen(false)}
        >
          <Trans id="Close" />
        </ThemedButton>
        {hasUnsyncedChats ? (
          <ThemedButton
            loading={isExporting}
            icon={<ArrowUpIcon className="w-4 h-4" />}
            data-element-id="unsynced-chats-export-button"
            onClick={exportUnsyncedChats}
            disabled={isExporting || isLoading}
          >
            <Trans id="Export Backup" />
          </ThemedButton>
        ) : null}
      </DialogButtonRow>
    </AppDialog>
  );
}
