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
let StaleVersionReloadDialogApi;
let c = (e) => "string" == typeof e && "" !== e && "DEV" !== e;
let b = (e) => {
  if ("number" != typeof e && "string" != typeof e) return null;
  let t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : null;
};
let f = (e) => `TM_FORCED_RELOAD_${e}`;
let v = () => {};
function StaleVersionReloadDialog() {
  let e = useServerHostConfig(),
    { mustReload, reloadToLatestVersion } = (function ({
      isFirstParty,
      loadedSHA,
    }) {
      let [r, i] = React.useState(null),
        n = React.useRef(false),
        a = React.useRef(false),
        l = React.useCallback(async () => {
          if (!n.current && !a.current) {
            a.current = true;
            try {
              let r = await fetch("/api/version", {
                cache: "no-store",
              });
              if (!r.ok) return;
              let { vercelGitSHA, buildTime } = await r.json(),
                s = (function ({
                  isFirstParty: e,
                  loadedSHA: t,
                  loadedBuildTime,
                  serverSHA,
                  serverBuildTime,
                }) {
                  let a = b(loadedBuildTime),
                    l = b(serverBuildTime);
                  return (
                    !!e &&
                    !!c(t) &&
                    !!c(serverSHA) &&
                    null !== a &&
                    null !== l &&
                    serverSHA !== t &&
                    l - a > 12096e5
                  );
                })({
                  isFirstParty,
                  loadedSHA,
                  loadedBuildTime:
                    SharedEnvironment.sharedEnv.NEXT_PUBLIC_BUILD_TIME,
                  serverSHA: vercelGitSHA,
                  serverBuildTime: buildTime,
                }),
                o = (function ({ isStale, hasForcedReloadForSHA }) {
                  return isStale
                    ? hasForcedReloadForSHA
                      ? "banner"
                      : "force-reload"
                    : "none";
                })({
                  isStale: s,
                  hasForcedReloadForSHA:
                    s &&
                    ((e) => {
                      try {
                        return "1" === window.sessionStorage.getItem(f(e));
                      } catch {
                        return true;
                      }
                    })(vercelGitSHA),
                });
              if ("none" === o) return;
              n.current = true;
              if ("banner" === o) return void emitStaleVersionBanner();
              i(vercelGitSHA);
            } catch (error) {
              console.error("Error checking the app version:", error);
            } finally {
              a.current = false;
            }
          }
        }, [isFirstParty, loadedSHA]);
      React.useEffect(() => {
        let t;
        if (!isFirstParty) return;
        if ((t = new URL(window.location.href)).searchParams.has("v")) {
          t.searchParams.delete("v");
          window.history.replaceState(window.history.state, "", t.toString());
        }
        l();
        let r = null,
          i = () => {
            window.clearInterval(r);
            r = null;
          },
          n = () => {
            null === r && (r = window.setInterval(l, 36e5));
          },
          a = () => {
            if ("visible" === document.visibilityState) {
              l();
              n();
            } else i();
          };
        "visible" === document.visibilityState && n();
        document.addEventListener("visibilitychange", a);
        return () => {
          i();
          document.removeEventListener("visibilitychange", a);
        };
      }, [isFirstParty, l]);
      let s = React.useCallback(() => {
        if (!r) return;
        if (
          !((e) => {
            try {
              window.sessionStorage.setItem(f(e), "1");
              return true;
            } catch {
              return false;
            }
          })(r)
        ) {
          i(null);
          emitStaleVersionBanner();
          return;
        }
        let uRL = new URL(window.location.href);
        uRL.searchParams.set("v", r);
        window.location.assign(uRL.toString());
      }, [r]);
      return {
        mustReload: !!r,
        reloadToLatestVersion: s,
      };
    })({
      isFirstParty: !!e?.firstParty,
      loadedSHA: e?.vercelGitSHA,
    }),
    [m, x] = React.useState(false),
    [k, p] = React.useState(false),
    y = React.useRef(null),
    [E, j] = React.useState(null),
    S = mustReload && !m && !k;
  React.useEffect(() => {
    S && y.current?.focus();
  }, [S]);
  React.useEffect(() => {
    let e = E?.closest('[data-element-id="pop-up-modal"]');
    if (!mustReload || !e) return;
    let t = new Set(),
      r = [];
    for (let t = e; t.parentElement && t !== document.body; t = t.parentElement)
      r.push(t);
    let i = () => {
        r.forEach((e) => {
          [...e.parentElement.children]
            .filter((t) => t !== e && !t.inert)
            .forEach((e) => {
              e.inert = true;
              t.add(e);
            });
        });
      },
      n = () => {
        (r.forEach((e) => {
          e.inert = false;
        }),
        y.current && !y.current.disabled)
          ? y.current.focus()
          : E.focus();
      };
    i();
    n();
    let a = new MutationObserver(() => {
      i();
      e.contains(document.activeElement) || n();
    });
    r.forEach((e) => {
      a.observe(e.parentElement, {
        childList: true,
      });
      a.observe(e, {
        attributeFilter: ["inert"],
      });
    });
    let l = (t) => {
      if ("Tab" === t.key) {
        t.preventDefault();
        n();
        return;
      }
      if (!e.contains(t.target)) {
        t.stopImmediatePropagation();
        t.preventDefault();
        n();
      }
    };
    window.addEventListener("keydown", l, true);
    return () => {
      a.disconnect();
      window.removeEventListener("keydown", l, true);
      t.forEach((e) => {
        e.inert = false;
      });
    };
  }, [mustReload, E]);
  React.useEffect(() => {
    if (mustReload) {
      x(hasActiveGenerations());
      return ChatGenerationEvents__(() =>
        queueMicrotask(() => x(hasActiveGenerations())),
      );
    }
  }, [mustReload]);
  return (
    <AppDialog
      data-element-id="stale-version-reload-dialog"
      open={mustReload}
      setOpen={v}
      showCloseButton={false}
      customZ="z-[400]"
    >
      <div
        ref={j}
        tabIndex={-1}
        className="mb-5 space-y-0.5 text-center outline-none"
      >
        <DialogTitle
          as="h2"
          className="text-xl font-semibold text-slate-900 dark:text-white"
        >
          <Trans id="zBrSTo" />
        </DialogTitle>
        <Description className="space-y-2 text-sm font-normal text-slate-600 dark:text-slate-400">
          <span className="block">
            <Trans id="dFIPb8" />
          </span>
          <span className="block" aria-live="polite">
            {m ? <Trans id="zdoxn9" /> : <Trans id="vBdqsN" />}
          </span>
        </Description>
      </div>
      <div className="flex flex-col">
        <ThemedButton
          ref={y}
          data-element-id="stale-version-reload-button"
          type="button"
          disabled={m || k}
          onClick={() => {
            p(true);
            reloadToLatestVersion();
          }}
        >
          {m || k ? (
            <LoadingSpinner className="h-4 w-4" aria-hidden="true" />
          ) : null}
          {k ? <Trans id="zfx4nP" /> : <Trans id="tF5Smn" />}
        </ThemedButton>
      </div>
    </AppDialog>
  );
}
StaleVersionReloadDialogApi = {
  default: StaleVersionReloadDialog,
};
export { StaleVersionReloadDialogApi };
