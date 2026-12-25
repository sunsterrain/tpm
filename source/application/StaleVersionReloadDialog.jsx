import { LoadingSpinner } from "../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../shared/ui/ThemedButton.jsx";
import { Trans } from "@lingui/react";
import { AppDialog } from "../shared/ui/Dialog.jsx";
import { useServerHostConfig } from "./ServerHostConfigContext.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import SharedEnvironment from "../services/api/SharedEnvironment.js";
import {
  emitStaleVersionBanner,
  hasActiveGenerations,
  subscribeToGenerating,
} from "../features/chat/generation/ChatGenerationEvents.js";
import { Column } from "../shared/ui/Column.jsx";
import { Text } from "../shared/ui/Text.jsx";
import { DialogTitleText } from "../shared/ui/DialogTitleText.jsx";
import {
  StaleVersionText,
  UpdateRequiredSection,
} from "./StaleVersionReloadDialogElements.jsx";

const isReleasedVersion = (text) =>
  typeof text == "string" && text !== "" && text !== "DEV";

const parseVersionNumber = (number) => {
  if (typeof number != "number" && typeof number != "string") return null;
  const NumberResult = Number(number);
  return Number.isFinite(NumberResult) && NumberResult > 0
    ? NumberResult
    : null;
};

const getForcedReloadKey = (version) => `TM_FORCED_RELOAD_${version}`;
const setOpen = () => {};
function checkIsStale({
  isFirstParty,
  loadedSHA,
  loadedBuildTime,
  serverSHA,
  serverBuildTime,
}) {
  const parseVersionNumberResult = parseVersionNumber(loadedBuildTime);
  const versionNumber = parseVersionNumber(serverBuildTime);
  return (
    !!isFirstParty &&
    !!isReleasedVersion(loadedSHA) &&
    !!isReleasedVersion(serverSHA) &&
    parseVersionNumberResult !== null &&
    versionNumber !== null &&
    serverSHA !== loadedSHA &&
    versionNumber - parseVersionNumberResult > 12096e5
  );
}

function getReloadAction({ isStale, hasForcedReloadForSHA }) {
  if (!isStale) {
    return "none";
  }
  if (hasForcedReloadForSHA) return "banner";
  return "force-reload";
}

function markForcedReload(buildSHA) {
  try {
    window.sessionStorage.setItem(getForcedReloadKey(buildSHA), "1");
    return true;
  } catch {
    return false;
  }
}

function hasForcedReload(buildSHA) {
  try {
    return window.sessionStorage.getItem(getForcedReloadKey(buildSHA)) === "1";
  } catch {
    return true;
  }
}

function useStaleVersionCheck({ isFirstParty, loadedSHA }) {
  const [vercelGitSHA, setVercelGitSHA] = useState(null);
  const ref = useRef(false);
  const isCheckingRef = useRef(false);
  const interval = useCallback(async () => {
    if (!ref.current && !isCheckingRef.current) {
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
        ref.current = true;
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
    const uRL = new URL(window.location.href);
    if (uRL.searchParams.has("v")) {
      uRL.searchParams.delete("v");
      window.history.replaceState(window.history.state, "", uRL.toString());
    }
    interval();
    let intervalID = null;
    const handleClearInterval = () => {
      window.clearInterval(intervalID);
      intervalID = null;
    };
    const startInterval = () => {
      if (intervalID === null) {
        intervalID = window.setInterval(interval, 36e5);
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
    const uRL = new URL(window.location.href);
    uRL.searchParams.set("v", vercelGitSHA);
    window.location.assign(uRL.toString());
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
  const themedButtonRef = useRef(null);
  const [dialogElement, setDialogElement] = useState(null);
  const isMissing = mustReload && !isReloading && !hasReloadFailed;
  useEffect(() => {
    if (isMissing) {
      themedButtonRef.current?.focus();
    }
  }, [isMissing]);
  useEffect(() => {
    const element = dialogElement?.closest('[data-element-id="pop-up-modal"]');
    if (!mustReload || !element) return;
    const set = new Set();
    const items = [];
    for (
      let index = element;
      index.parentElement && index !== document.body;
      index = index.parentElement
    )
      items.push(index);
    const handleForEach = () => {
      items.forEach((item) => {
        [...item.parentElement.children]
          .filter(
            (siblingElement) =>
              siblingElement !== item && !siblingElement.inert,
          )
          .forEach((siblingElement) => {
            siblingElement.inert = true;
            set.add(siblingElement);
          });
      });
    };
    const handleForEach2 = () => {
      items.forEach((item) => {
        item.inert = false;
      });
      if (themedButtonRef.current && !themedButtonRef.current.disabled) {
        themedButtonRef.current.focus();
      } else {
        dialogElement.focus();
      }
    };
    handleForEach();
    handleForEach2();
    const mutationObserver = new MutationObserver(() => {
      handleForEach();
      if (!element.contains(document.activeElement)) {
        handleForEach2();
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
    const handleKeydown = (event) => {
      if (event.key === "Tab") {
        event.preventDefault();
        handleForEach2();
        return;
      }
      if (!element.contains(event.target)) {
        event.stopImmediatePropagation();
        event.preventDefault();
        handleForEach2();
      }
    };
    window.addEventListener("keydown", handleKeydown, true);
    return () => {
      mutationObserver.disconnect();
      window.removeEventListener("keydown", handleKeydown, true);
      set.forEach((item) => {
        item.inert = false;
      });
    };
  }, [mustReload, dialogElement]);
  useEffect(() => {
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
              <Trans
                id="zdoxn9" /* You can reload when the response finishes. */
              />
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
