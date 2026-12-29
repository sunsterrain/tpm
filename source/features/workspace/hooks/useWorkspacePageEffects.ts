import type { WorkspaceDialogs } from "./useWorkspaceDialogState.ts";
import type { WorkspaceLicense } from "./useWorkspaceLicenseState.ts";
import type { WorkspaceChatState } from "./useWorkspaceChatState.ts";
import type { WorkspaceAccount } from "./useWorkspaceAccount.ts";
import { useEffect } from "react";
import { subscribeToSyncEvents } from "../actions/subscribeToSyncEvents.ts";
import { isOwnAppUrl } from "../../../services/browser/RuntimeEnvironment.ts";
import type { Agent, HostConfig } from "../../../shared/types";
import type { useWorkspaceData } from "./useWorkspaceData.ts";

/** Keep the page itself in step with the workspace: theme, links to an agent, scroll position and the exit question. */
export function useWorkspacePageEffects({
  dialogs,
  license,
  chatState,
  account,
  isFirstMessageLink,
  workspaceData,
  hostConfig,
  query,
  characterFromLink,
  findCharacterByID,
  setCharacterFromLink,
  router,
  isDarkMode,
  unsubscribe,
  registerHandler,
}: {
  dialogs: WorkspaceDialogs;
  license: WorkspaceLicense;
  chatState: WorkspaceChatState;
  account: WorkspaceAccount;
  isFirstMessageLink: () => void;
  workspaceData: ReturnType<typeof useWorkspaceData>;
  hostConfig: HostConfig;
  query: any;
  characterFromLink: any;
  findCharacterByID: (agentID: string) => any;
  setCharacterFromLink: (value: string) => void;
  router: Record<string, any>;
  isDarkMode: boolean;
  unsubscribe: () => void;
  registerHandler: (handler: { id: string; handler: () => void }) => void;
}) {
  const { setIsSyncScreenOpen, setIsExitIntentDialogOpen } = dialogs;
  const { licenseVerified } = license;
  const { mountedChatsRef, currentTab } = chatState;
  const { setIsInitialSyncDone, syncEventRef, syncInitiatedOnDevice } = account;
  useEffect(
    () =>
      subscribeToSyncEvents({
        isFirstMessageLink,
        refreshChats: workspaceData.refreshChats,
        mountedChatsRef,
        verifyLicenseKeyRef: workspaceData.verifyLicenseKeyRef,
        setIsSyncScreenOpen,
        setIsInitialSyncDone,
        syncEventRef,
        syncInitiatedOnDevice,
      }),
    [workspaceData.refreshChats, syncEventRef, syncInitiatedOnDevice],
  );
  useEffect(() => {
    if (!hostConfig.loginRequired && query.agent && !characterFromLink) {
      const { agent, ...rest } = query;
      const characterByID = findCharacterByID(agent);
      if (characterByID) {
        setCharacterFromLink(characterByID);
        router.replace({
          pathname: router.pathname,
          query: {
            ...rest,
          },
        });
      }
    }
  }, [query, characterFromLink, findCharacterByID, router, hostConfig.loginRequired]);
  useEffect(() => {
    Object.entries<any>(workspaceData.sidebarColorVariables).forEach(([variableName, color]) => {
      document.body.style.setProperty(variableName, color);
    });
  }, [workspaceData.sidebarColorVariables]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentTab]);
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);
  useEffect(() => {
    if (licenseVerified !== null) {
      if (licenseVerified || hostConfig?.managed) {
        unsubscribe();
      } else {
        registerHandler({
          id: "openModal",
          handler: () => {
            if (!window.document.getElementById("headlessui-portal-root")) {
              if (licenseVerified || hostConfig?.managed) {
                unsubscribe();
              } else if (isOwnAppUrl(window.location.origin)) {
                setIsExitIntentDialogOpen(true);
              }
            }
          },
        });
      }
    }
  }, [licenseVerified, hostConfig, registerHandler, unsubscribe]);
}
