import { useEffect } from "react";
import { subscribeToSyncEvents } from "../actions/subscribeToSyncEvents.js";
import { isOwnAppUrl } from "../../../services/browser/RuntimeEnvironment.js";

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
    Object.entries(workspaceData.sidebarColorVariables).forEach(([variableName, color]) => {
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
