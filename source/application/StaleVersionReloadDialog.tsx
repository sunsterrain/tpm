import { LoadingSpinner } from "../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";
import { AppDialog } from "../shared/ui/Dialog.tsx";
import { useServerHostConfig } from "../services/api/serverHostConfig.ts";
import { useCallback, useEffect, useRef, useState } from "react";
import SharedEnvironment from "../services/api/SharedEnvironment.ts";
import {
  emitStaleVersionBanner,
  hasActiveGenerations,
  subscribeToGenerating,
} from "../features/chat/generation/ChatGenerationEvents.ts";
import { Column } from "../shared/ui/Column.tsx";
import { Text } from "../shared/ui/Text.tsx";
import { DialogTitleText } from "../shared/ui/DialogTitleText.tsx";
import { StaleVersionText, UpdateRequiredSection } from "./StaleVersionReloadDialogElements.tsx";

const isReleasedVersion = (text: string) =>
  typeof text == "string" && text !== "" && text !== "DEV";

const parseVersionNumber = (number: string) => {
  if (typeof number != "number" && typeof number != "string") return null;
  const numericValue = Number(number);
  return Number.isFinite(numericValue) && numericValue > 0 ? numericValue : null;
};

const getForcedReloadKey = (version: any) => `TM_FORCED_RELOAD_${version}`;
const setOpen = () => {};
interface CheckIsStaleInput {
  isFirstParty: boolean;
  loadedSHA: string;
  loadedBuildTime: string;
  serverSHA: string;
  serverBuildTime: string;
}

function checkIsStale({
  isFirstParty,
  loadedSHA,
  loadedBuildTime,
  serverSHA,
  serverBuildTime,
}: CheckIsStaleInput) {
  const parsedVersionNumber = parseVersionNumber(loadedBuildTime);
  const versionNumber = parseVersionNumber(serverBuildTime);
  return (
    !!isFirstParty &&
    !!isReleasedVersion(loadedSHA) &&
    !!isReleasedVersion(serverSHA) &&
    parsedVersionNumber !== null &&
    versionNumber !== null &&
    serverSHA !== loadedSHA &&
    versionNumber - parsedVersionNumber > 1_209_600_000
  );
}

function getReloadAction({
  isStale,
  hasForcedReloadForSHA,
}: {
  isStale: boolean;
  hasForcedReloadForSHA: boolean;
}) {
  if (!isStale) {
    return "none";
  }
  if (hasForcedReloadForSHA) return "banner";
  return "force-reload";
}

function markForcedReload(buildSHA: any) {
  try {
    window.sessionStorage.setItem(getForcedReloadKey(buildSHA), "1");
    return true;
  } catch {
    return false;
  }
}

function hasForcedReload(buildSHA: any) {
  try {
    return window.sessionStorage.getItem(getForcedReloadKey(buildSHA)) === "1";
  } catch {
    return true;
  }
}

function useStaleVersionCheck({
  isFirstParty,
  loadedSHA,
}: {
  isFirstParty: boolean;
  loadedSHA: string;
}) {
  const [vercelGitSHA, setVercelGitSHA] = useState<string | null | undefined>(null);
  const hasReloadedRef = useRef(false);
  const isCheckingRef = useRef(false);
  const interval = useCallback(async () => {
    if (!hasReloadedRef.current && !isCheckingRef.current) {
      isCheckingRef.current = true;
      try {
        const response = await fetch("/api/version", {
          cache: "no-store",
        });
        if (!response.ok) return;
        const { vercelGitSHA, buildTime } = await response.json();
        const isStale = checkIsStale({
          isFirstParty,
          loadedSHA,
          loadedBuildTime: SharedEnvironment.sharedEnv.NEXT_PUBLIC_BUILD_TIME,
          serverSHA: vercelGitSHA,
          serverBuildTime: buildTime,
        });
        const reloadAction = getReloadAction({
          isStale,
          hasForcedReloadForSHA: isStale && hasForcedReload(vercelGitSHA),
        });
        if (reloadAction === "none") return;
        hasReloadedRef.current = true;
        if (reloadAction === "banner") {
          emitStaleVersionBanner();
          return;
        }
        setVercelGitSHA(vercelGitSHA);
      } catch (error) {
        console.error("Error checking the app version:", error);
      } finally {
        isCheckingRef.current = false;
      }
    }
  }, [isFirstParty, loadedSHA]);
  useEffect(() => {
    if (!isFirstParty) return;
    const parsedURL = new URL(window.location.href);
    if (parsedURL.searchParams.has("v")) {
      parsedURL.searchParams.delete("v");
      window.history.replaceState(window.history.state, "", parsedURL.toString());
    }
    interval();
    let intervalID: any = null;
    const handleClearInterval = () => {
      window.clearInterval(intervalID);
      intervalID = null;
    };
    const startInterval = () => {
      if (intervalID === null) {
        intervalID = window.setInterval(interval, 3_600_000);
      }
    };
    const handleVisibilitychange = () => {
      if (document.visibilityState === "visible") {
        interval();
        startInterval();
      } else handleClearInterval();
    };
    if (document.visibilityState === "visible") {
      startInterval();
    }
    document.addEventListener("visibilitychange", handleVisibilitychange);
    return () => {
      handleClearInterval();
      document.removeEventListener("visibilitychange", handleVisibilitychange);
    };
  }, [isFirstParty, interval]);
  const reloadToLatestVersion = useCallback(() => {
    if (!vercelGitSHA) return;
    if (!markForcedReload(vercelGitSHA)) {
      setVercelGitSHA(null);
      emitStaleVersionBanner();
      return;
    }
    const parsedURL = new URL(window.location.href);
    parsedURL.searchParams.set("v", vercelGitSHA);
    window.location.assign(parsedURL.toString());
  }, [vercelGitSHA]);
  return {
    mustReload: !!vercelGitSHA,
    reloadToLatestVersion,
  };
}

function StaleVersionReloadDialog() {
  const serverHostConfig = useServerHostConfig();
  const { mustReload, reloadToLatestVersion } = useStaleVersionCheck({
    isFirstParty: !!serverHostConfig?.firstParty,
    loadedSHA: serverHostConfig?.vercelGitSHA,
  });
  const [isReloading, setIsReloading] = useState(false);
  const [hasReloadFailed, setHasReloadFailed] = useState(false);
  const themedButtonRef = useRef<HTMLButtonElement | null>(null);
  const [dialogElement, setDialogElement] = useState<any>(null);
  const shouldReloadNow = mustReload && !isReloading && !hasReloadFailed;
  useEffect(() => {
    if (shouldReloadNow) {
      themedButtonRef.current?.focus();
    }
  }, [shouldReloadNow]);
  useEffect(() => {
    const modalElement = dialogElement?.closest('[data-element-id="pop-up-modal"]');
    if (!mustReload || !modalElement) return;
    const disabledElements = new Set();
    const items: any[] = [];
    for (
      let index = modalElement;
      index.parentElement && index !== document.body;
      index = index.parentElement
    )
      items.push(index);
    const blockOutsideAccess = () => {
      items.forEach((item) => {
        [...item.parentElement.children]
          .filter((siblingElement) => siblingElement !== item && !siblingElement.inert)
          .forEach((siblingElement) => {
            siblingElement.inert = true;
            disabledElements.add(siblingElement);
          });
      });
    };
    const restoreAccess = () => {
      items.forEach((item) => {
        item.inert = false;
      });
      if (themedButtonRef.current && !themedButtonRef.current.disabled) {
        themedButtonRef.current.focus();
      } else {
        dialogElement.focus();
      }
    };
    blockOutsideAccess();
    restoreAccess();
    const mutationObserver = new MutationObserver(() => {
      blockOutsideAccess();
      if (!modalElement.contains(document.activeElement)) {
        restoreAccess();
      }
    });
    items.forEach((item) => {
      mutationObserver.observe(item.parentElement, {
        childList: true,
      });
      mutationObserver.observe(item, {
        attributeFilter: ["inert"],
      });
    });
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        event.preventDefault();
        restoreAccess();
        return;
      }
      if (!modalElement.contains(event.target)) {
        event.stopImmediatePropagation();
        event.preventDefault();
        restoreAccess();
      }
    };
    window.addEventListener("keydown", handleKeydown, true);
    return () => {
      mutationObserver.disconnect();
      window.removeEventListener("keydown", handleKeydown, true);
      disabledElements.forEach((item: any) => {
        item.inert = false;
      });
    };
  }, [mustReload, dialogElement]);
  useEffect((): any => {
    if (mustReload) {
      setIsReloading(hasActiveGenerations());
      return subscribeToGenerating(() =>
        queueMicrotask(() => setIsReloading(hasActiveGenerations())),
      );
    }
  }, [mustReload]);
  return (
    <AppDialog
      data-element-id="stale-version-reload-dialog"
      open={mustReload}
      setOpen={setOpen}
      showCloseButton={false}
      customZ="z-[400]"
    >
      <UpdateRequiredSection ref={setDialogElement} tabIndex={-1}>
        <DialogTitleText as="h2" tone="strong" scale="xl" weight="semibold">
          <Trans id="zBrSTo" /* Update required */ />
        </DialogTitleText>
        <StaleVersionText>
          <Text block>
            <Trans
              id="dFIPb8" /* This version of TypingMind is out of date. Reload the page to keep using it. */
            />
          </Text>
          <Text block aria-live="polite">
            {isReloading ? (
              <Trans id="zdoxn9" /* You can reload when the response finishes. */ />
            ) : (
              <Trans id="vBdqsN" /* You won't lose your chats or settings. */ />
            )}
          </Text>
        </StaleVersionText>
      </UpdateRequiredSection>
      <Column>
        <ThemedButton
          ref={themedButtonRef}
          data-element-id="stale-version-reload-button"
          type="button"
          disabled={isReloading || hasReloadFailed}
          onClick={() => {
            setHasReloadFailed(true);
            reloadToLatestVersion();
          }}
        >
          {isReloading || hasReloadFailed ? (
            <LoadingSpinner className="h-4 w-4" aria-hidden="true" />
          ) : null}
          {hasReloadFailed ? (
            <Trans id="zfx4nP" /* Reloading… */ />
          ) : (
            <Trans id="tF5Smn" /* Reload page */ />
          )}
        </ThemedButton>
      </Column>
    </AppDialog>
  );
}

export const StaleVersionReloadDialogApi = {
  default: StaleVersionReloadDialog,
};
