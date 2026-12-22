import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "react/jsx-runtime";
import { Description, DialogTitle } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { AppDialog } from "../Dialog.jsx";
import { useServerHostConfig } from "./ServerHostConfigContext.jsx";
import * as React from "react";
import SharedEnvironment from "./SharedEnvironment.jsx";
import {
  emitStaleVersionBanner,
  hasActiveGenerations,
  ChatGenerationEvents__,
} from "../chat/ChatGenerationEvents.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Text } from "../components/ui/Text.jsx";
let StaleVersionReloadDialogApi;
let callback = (text) =>
  typeof text == "string" && text !== "" && text !== "DEV";
let callback2 = (number) => {
  if (typeof number != "number" && typeof number != "string") return null;
  let NumberResult = Number(number);
  return Number.isFinite(NumberResult) && NumberResult > 0
    ? NumberResult
    : null;
};
let callback3 = (value) => `TM_FORCED_RELOAD_${value}`;
let setOpen = () => {};
function StaleVersionReloadDialog() {
  let serverHostConfig = useServerHostConfig(),
    { mustReload, reloadToLatestVersion } = (function ({
      isFirstParty,
      loadedSHA,
    }) {
      let [state, setState] = React.useState(null),
        ref = React.useRef(false),
        ref2 = React.useRef(false),
        callback4 = React.useCallback(async () => {
          if (!ref.current && !ref2.current) {
            ref2.current = true;
            try {
              let response = await fetch("/api/version", {
                cache: "no-store",
              });
              if (!response.ok) return;
              let { vercelGitSHA, buildTime } = await response.json(),
                value = (function ({
                  isFirstParty: isFirstParty2,
                  loadedSHA: loadedSHA2,
                  loadedBuildTime,
                  serverSHA,
                  serverBuildTime,
                }) {
                  let callback2Result = callback2(loadedBuildTime),
                    callback2Result2 = callback2(serverBuildTime);
                  return (
                    !!isFirstParty2 &&
                    !!callback(loadedSHA2) &&
                    !!callback(serverSHA) &&
                    callback2Result !== null &&
                    callback2Result2 !== null &&
                    serverSHA !== loadedSHA2 &&
                    callback2Result2 - callback2Result > 12096e5
                  );
                })({
                  isFirstParty,
                  loadedSHA,
                  loadedBuildTime:
                    SharedEnvironment.sharedEnv.NEXT_PUBLIC_BUILD_TIME,
                  serverSHA: vercelGitSHA,
                  serverBuildTime: buildTime,
                }),
                value2 = (function ({ isStale, hasForcedReloadForSHA }) {
                  return isStale
                    ? hasForcedReloadForSHA
                      ? "banner"
                      : "force-reload"
                    : "none";
                })({
                  isStale: value,
                  hasForcedReloadForSHA:
                    value &&
                    ((value3) => {
                      try {
                        return (
                          window.sessionStorage.getItem(callback3(value3)) ===
                          "1"
                        );
                      } catch {
                        return true;
                      }
                    })(vercelGitSHA),
                });
              if (value2 === "none") return;
              ref.current = true;
              if (value2 === "banner") return void emitStaleVersionBanner();
              setState(vercelGitSHA);
            } catch (error) {
              console.error("Error checking the app version:", error);
            } finally {
              ref2.current = false;
            }
          }
        }, [isFirstParty, loadedSHA]);
      React.useEffect(() => {
        let value;
        if (!isFirstParty) return;
        if ((value = new URL(window.location.href)).searchParams.has("v")) {
          value.searchParams.delete("v");
          window.history.replaceState(
            window.history.state,
            "",
            value.toString(),
          );
        }
        callback4();
        let value2 = null,
          callback5 = () => {
            window.clearInterval(value2);
            value2 = null;
          },
          callback6 = () => {
            value2 === null && (value2 = window.setInterval(callback4, 36e5));
          },
          handleVisibilitychange = () => {
            if (document.visibilityState === "visible") {
              callback4();
              callback6();
            } else callback5();
          };
        document.visibilityState === "visible" && callback6();
        document.addEventListener("visibilitychange", handleVisibilitychange);
        return () => {
          callback5();
          document.removeEventListener(
            "visibilitychange",
            handleVisibilitychange,
          );
        };
      }, [isFirstParty, callback4]);
      let value4 = React.useCallback(() => {
        if (!state) return;
        if (
          !((value) => {
            try {
              window.sessionStorage.setItem(callback3(value), "1");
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
        let uRL = new URL(window.location.href);
        uRL.searchParams.set("v", state);
        window.location.assign(uRL.toString());
      }, [state]);
      return {
        mustReload: !!state,
        reloadToLatestVersion: value4,
      };
    })({
      isFirstParty: !!serverHostConfig?.firstParty,
      loadedSHA: serverHostConfig?.vercelGitSHA,
    }),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    ref3 = React.useRef(null),
    [state2, setState2] = React.useState(null),
    isMissing = mustReload && !flag && !flag2;
  React.useEffect(() => {
    isMissing && ref3.current?.focus();
  }, [isMissing]);
  React.useEffect(() => {
    let element = state2?.closest('[data-element-id="pop-up-modal"]');
    if (!mustReload || !element) return;
    let set = new Set(),
      items = [];
    for (
      let index = element;
      index.parentElement && index !== document.body;
      index = index.parentElement
    )
      items.push(index);
    let callback4 = () => {
        items.forEach((item) => {
          [...item.parentElement.children]
            .filter((item2) => item2 !== item && !item2.inert)
            .forEach((item2) => {
              item2.inert = true;
              set.add(item2);
            });
        });
      },
      callback5 = () => {
        (items.forEach((item) => {
          item.inert = false;
        }),
        ref3.current && !ref3.current.disabled)
          ? ref3.current.focus()
          : state2.focus();
      };
    callback4();
    callback5();
    let mutationObserver = new MutationObserver(() => {
      callback4();
      element.contains(document.activeElement) || callback5();
    });
    items.forEach((item) => {
      mutationObserver.observe(item.parentElement, {
        childList: true,
      });
      mutationObserver.observe(item, {
        attributeFilter: ["inert"],
      });
    });
    let handleKeydown = (event) => {
      if (event.key === "Tab") {
        event.preventDefault();
        callback5();
        return;
      }
      if (!element.contains(event.target)) {
        event.stopImmediatePropagation();
        event.preventDefault();
        callback5();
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
  React.useEffect(() => {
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
        ref={setState2}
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
          <Trans id="zBrSTo" />
        </DialogTitle>
        <Description className="space-y-2 text-sm font-normal text-slate-600 dark:text-slate-400">
          <Text block>
            <Trans id="dFIPb8" />
          </Text>
          <Text block aria-live="polite">
            {flag ? <Trans id="zdoxn9" /> : <Trans id="vBdqsN" />}
          </Text>
        </Description>
      </Stack>
      <Column>
        <ThemedButton
          ref={ref3}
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
          {flag2 ? <Trans id="zfx4nP" /> : <Trans id="tF5Smn" />}
        </ThemedButton>
      </Column>
    </AppDialog>
  );
}
StaleVersionReloadDialogApi = {
  default: StaleVersionReloadDialog,
};
export { StaleVersionReloadDialogApi };
