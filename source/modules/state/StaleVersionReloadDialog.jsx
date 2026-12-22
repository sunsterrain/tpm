import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { Description, DialogTitle } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { AppDialog } from "../Dialog.jsx";
import { useServerHostConfig } from "./ServerHostConfigContext.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import SharedEnvironment from "./SharedEnvironment.jsx";
import {
  emitStaleVersionBanner,
  hasActiveGenerations,
  ChatGenerationEvents__,
} from "../chat/ChatGenerationEvents.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Text } from "../components/ui/Text.jsx";
const isReleasedVersion = (text) =>
  typeof text == "string" && text !== "" && text !== "DEV";
const parseVersionNumber = (number) => {
  if (typeof number != "number" && typeof number != "string") return null;
  const NumberResult = Number(number);
  return Number.isFinite(NumberResult) && NumberResult > 0
    ? NumberResult
    : null;
};
const getForcedReloadKey = (value) => `TM_FORCED_RELOAD_${value}`;
const setOpen = () => {};
function StaleVersionReloadDialog() {
  const serverHostConfig = useServerHostConfig();
  const { mustReload, reloadToLatestVersion } = (function ({
    isFirstParty,
    loadedSHA,
  }) {
    const [state, setState] = useState(null);
    const ref = useRef(false);
    const ref2 = useRef(false);
    const interval = useCallback(async () => {
      if (!ref.current && !ref2.current) {
        ref2.current = true;
        try {
          const response = await fetch("/api/version", {
            cache: "no-store",
          });
          if (!response.ok) return;
          const { vercelGitSHA, buildTime } = await response.json();
          const isStale = (function ({
            isFirstParty,
            loadedSHA,
            loadedBuildTime,
            serverSHA,
            serverBuildTime,
          }) {
            const callback2Result = parseVersionNumber(loadedBuildTime);
            const callback2Result2 = parseVersionNumber(serverBuildTime);
            return (
              !!isFirstParty &&
              !!isReleasedVersion(loadedSHA) &&
              !!isReleasedVersion(serverSHA) &&
              callback2Result !== null &&
              callback2Result2 !== null &&
              serverSHA !== loadedSHA &&
              callback2Result2 - callback2Result > 12096e5
            );
          })({
            isFirstParty,
            loadedSHA,
            loadedBuildTime: SharedEnvironment.sharedEnv.NEXT_PUBLIC_BUILD_TIME,
            serverSHA: vercelGitSHA,
            serverBuildTime: buildTime,
          });
          const value2 = (function ({ isStale, hasForcedReloadForSHA }) {
            if (!isStale) {
              return "none";
            }
            if (hasForcedReloadForSHA) return "banner";
            return "force-reload";
          })({
            isStale,
            hasForcedReloadForSHA:
              isStale &&
              ((value3) => {
                try {
                  return (
                    window.sessionStorage.getItem(
                      getForcedReloadKey(value3),
                    ) === "1"
                  );
                } catch {
                  return true;
                }
              })(vercelGitSHA),
          });
          if (value2 === "none") return;
          ref.current = true;
          if (value2 === "banner") {
            emitStaleVersionBanner();
            return;
          }
          setState(vercelGitSHA);
        } catch (error) {
          console.error("Error checking the app version:", error);
        } finally {
          ref2.current = false;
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
      let value2 = null;
      const handleClearInterval = () => {
        window.clearInterval(value2);
        value2 = null;
      };
      const callback6 = () => {
        if (value2 === null) {
          value2 = window.setInterval(interval, 36e5);
        }
      };
      const handleVisibilitychange = () => {
        if (document.visibilityState === "visible") {
          interval();
          callback6();
        } else handleClearInterval();
      };
      if (document.visibilityState === "visible") {
        callback6();
      }
      document.addEventListener("visibilitychange", handleVisibilitychange);
      return () => {
        handleClearInterval();
        document.removeEventListener(
          "visibilitychange",
          handleVisibilitychange,
        );
      };
    }, [isFirstParty, interval]);
    const reloadToLatestVersion = useCallback(() => {
      if (!state) return;
      if (
        !((value) => {
          try {
            window.sessionStorage.setItem(getForcedReloadKey(value), "1");
            return true;
          } catch {
            return false;
          }
        })(state)
      ) {
        setState(null);
        emitStaleVersionBanner();
        return;
      }
      const uRL = new URL(window.location.href);
      uRL.searchParams.set("v", state);
      window.location.assign(uRL.toString());
    }, [state]);
    return {
      mustReload: !!state,
      reloadToLatestVersion,
    };
  })({
    isFirstParty: !!serverHostConfig?.firstParty,
    loadedSHA: serverHostConfig?.vercelGitSHA,
  });
  const [flag, setFlag] = useState(false);
  const [flag2, setFlag2] = useState(false);
  const themedButtonRef = useRef(null);
  const [state2, setState] = useState(null);
  const isMissing = mustReload && !flag && !flag2;
  useEffect(() => {
    if (isMissing) {
      themedButtonRef.current?.focus();
    }
  }, [isMissing]);
  useEffect(() => {
    const element = state2?.closest('[data-element-id="pop-up-modal"]');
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
          .filter((item2) => item2 !== item && !item2.inert)
          .forEach((item2) => {
            item2.inert = true;
            set.add(item2);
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
        state2.focus();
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
  }, [mustReload, state2]);
  useEffect(() => {
    if (mustReload) {
      setFlag(hasActiveGenerations());
      return ChatGenerationEvents__(() =>
        queueMicrotask(() => setFlag(hasActiveGenerations())),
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
      <Stack
        ref={setState}
        tabIndex={-1}
        mb="5"
        space="0.5"
        textAlign="center"
        className="outline-none"
      >
        <DialogTitle
          as="h2"
          className="text-xl font-semibold text-slate-900 dark:text-white"
        >
          <Trans id="zBrSTo" /* Update required */ />
        </DialogTitle>
        <Description className="space-y-2 text-sm font-normal text-slate-600 dark:text-slate-400">
          <Text block>
            <Trans
              id="dFIPb8" /* This version of TypingMind is out of date. Reload the page to keep using it. */
            />
          </Text>
          <Text block aria-live="polite">
            {flag ? (
              <Trans
                id="zdoxn9" /* You can reload when the response finishes. */
              />
            ) : (
              <Trans id="vBdqsN" /* You won't lose your chats or settings. */ />
            )}
          </Text>
        </Description>
      </Stack>
      <Column>
        <ThemedButton
          ref={themedButtonRef}
          data-element-id="stale-version-reload-button"
          type="button"
          disabled={flag || flag2}
          onClick={() => {
            setFlag2(true);
            reloadToLatestVersion();
          }}
        >
          {flag || flag2 ? (
            <LoadingSpinner className="h-4 w-4" aria-hidden="true" />
          ) : null}
          {flag2 ? (
            <Trans id="zfx4nP" /* Reloading… */ />
          ) : (
            <Trans id="tF5Smn" /* Reload page */ />
          )}
        </ThemedButton>
      </Column>
    </AppDialog>
  );
}
const StaleVersionReloadDialogApi = {
  default: StaleVersionReloadDialog,
};
export { StaleVersionReloadDialogApi };
