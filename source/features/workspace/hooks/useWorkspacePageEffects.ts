import { useEffect } from "react";
import { subscribeToSyncEvents } from "../actions/subscribeToSyncEvents.ts";
import { isOwnAppUrl } from "../../../services/browser/RuntimeEnvironment.ts";

/** Keep the page itself in step with the workspace: theme, links to an agent, scroll position and the exit question. */
export function useWorkspacePageEffects({
  isFirstMessageLink,
  workspaceData,
  mountedChatsRef,
  setIsSyncScreenOpen,
  setIsInitialSyncDone,
  syncEventRef,
  syncInitiatedOnDevice,
  hostConfig,
  query,
  characterFromLink,
  findCharacterByID,
  setCharacterFromLink,
  router,
  currentTab,
  isDarkMode,
  licenseVerified,
  unsubscribe,
  registerHandler,
  setIsExitIntentDialogOpen,
}: {
  isFirstMessageLink: any;
  workspaceData: any;
  mountedChatsRef: { current: any };
  setIsSyncScreenOpen: (value: any) => void;
  setIsInitialSyncDone: (value: any) => void;
  syncEventRef: { current: any };
  syncInitiatedOnDevice: any;
  hostConfig: any;
  query: any;
  characterFromLink: any;
  findCharacterByID: any;
  setCharacterFromLink: (value: any) => void;
  router: any;
  currentTab: string;
  isDarkMode: boolean;
  licenseVerified: boolean;
  unsubscribe: any;
  registerHandler: any;
  setIsExitIntentDialogOpen: (value: any) => void;
}) {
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
