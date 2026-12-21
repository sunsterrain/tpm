import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  u: HeadlessuiReactPackage["Description"]
};
import * as HeadlessuiReactPackage2 from "@headlessui/react";
const HeadlessuiReactImport2 = {
  N: HeadlessuiReactPackage2["Dialog"],
  A: HeadlessuiReactPackage2["DialogBackdrop"],
  X: HeadlessuiReactPackage2["DialogPanel"],
  F: HeadlessuiReactPackage2["DialogTitle"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { DialogApi as DialogApiImport } from "../Dialog.jsx";
import { ServerHostConfigContextApi as ServerHostConfigContextApiImport } from "./ServerHostConfigContext.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "./SharedEnvironment.jsx";
import { ChatGenerationEventsApi as ChatGenerationEventsApiImport } from "../chat/ChatGenerationEvents.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
let StaleVersionReloadDialogApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var HeadlessuiReact = HeadlessuiReactImport;
var HeadlessuiReact2 = HeadlessuiReactImport2;
var LinguiReact = LinguiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var DialogApi = DialogApiImport;
var ServerHostConfigContextApi = ServerHostConfigContextApiImport;
var React = ReactImport;
var SharedEnvironmentApi = SharedEnvironmentApiImport;
var ChatGenerationEventsApi = ChatGenerationEventsApiImport;
let c = e => "string" == typeof e && "" !== e && "DEV" !== e;
let b = e => {
  if ("number" != typeof e && "string" != typeof e) return null;
  let t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : null;
};
let f = e => `TM_FORCED_RELOAD_${e}`;
var ThemedButtonApi = ThemedButtonApiImport;
let v = () => {};
StaleVersionReloadDialogApi = {
  default: function () {
    let e = (0, ServerHostConfigContextApi.H)(),
      {
        mustReload,
        reloadToLatestVersion
      } = function ({
        isFirstParty,
        loadedSHA
      }) {
        let [r, i] = (0, React.useState)(null),
          n = (0, React.useRef)(false),
          a = (0, React.useRef)(false),
          l = (0, React.useCallback)(async () => {
            if (!n.current && !a.current) {
              a.current = true;
              try {
                let r = await fetch("/api/version", {
                  cache: "no-store"
                });
                if (!r.ok) return;
                let {
                    vercelGitSHA,
                    buildTime
                  } = await r.json(),
                  s = function ({
                    isFirstParty: e,
                    loadedSHA: t,
                    loadedBuildTime,
                    serverSHA,
                    serverBuildTime
                  }) {
                    let a = b(loadedBuildTime),
                      l = b(serverBuildTime);
                    return !!e && !!c(t) && !!c(serverSHA) && null !== a && null !== l && serverSHA !== t && l - a > 12096e5;
                  }({
                    isFirstParty,
                    loadedSHA,
                    loadedBuildTime: SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_BUILD_TIME,
                    serverSHA: vercelGitSHA,
                    serverBuildTime: buildTime
                  }),
                  o = function ({
                    isStale,
                    hasForcedReloadForSHA
                  }) {
                    return isStale ? hasForcedReloadForSHA ? "banner" : "force-reload" : "none";
                  }({
                    isStale: s,
                    hasForcedReloadForSHA: s && (e => {
                      try {
                        return "1" === window.sessionStorage.getItem(f(e));
                      } catch {
                        return true;
                      }
                    })(vercelGitSHA)
                  });
                if ("none" === o) return;
                if (n.current = true, "banner" === o) return void (0, ChatGenerationEventsApi.i)();
                i(vercelGitSHA);
              } catch (error) {
                console.error("Error checking the app version:", error);
              } finally {
                a.current = false;
              }
            }
          }, [isFirstParty, loadedSHA]);
        (0, React.useEffect)(() => {
          let t;
          if (!isFirstParty) return;
          (t = new URL(window.location.href)).searchParams.has("v") && (t.searchParams.delete("v"), window.history.replaceState(window.history.state, "", t.toString())), l();
          let r = null,
            i = () => {
              window.clearInterval(r), r = null;
            },
            n = () => {
              null === r && (r = window.setInterval(l, 36e5));
            },
            a = () => {
              "visible" === document.visibilityState ? (l(), n()) : i();
            };
          return "visible" === document.visibilityState && n(), document.addEventListener("visibilitychange", a), () => {
            i(), document.removeEventListener("visibilitychange", a);
          };
        }, [isFirstParty, l]);
        let s = (0, React.useCallback)(() => {
          if (!r) return;
          if (!(e => {
            try {
              return window.sessionStorage.setItem(f(e), "1"), true;
            } catch {
              return false;
            }
          })(r)) {
            i(null), (0, ChatGenerationEventsApi.i)();
            return;
          }
          let uRL = new URL(window.location.href);
          uRL.searchParams.set("v", r), window.location.assign(uRL.toString());
        }, [r]);
        return {
          mustReload: !!r,
          reloadToLatestVersion: s
        };
      }({
        isFirstParty: !!e?.firstParty,
        loadedSHA: e?.vercelGitSHA
      }),
      [m, x] = (0, React.useState)(false),
      [k, p] = (0, React.useState)(false),
      y = (0, React.useRef)(null),
      [E, j] = (0, React.useState)(null),
      S = mustReload && !m && !k;
    return (0, React.useEffect)(() => {
      S && y.current?.focus();
    }, [S]), (0, React.useEffect)(() => {
      let e = E?.closest('[data-element-id="pop-up-modal"]');
      if (!mustReload || !e) return;
      let t = new Set(),
        r = [];
      for (let t = e; t.parentElement && t !== document.body; t = t.parentElement) r.push(t);
      let i = () => {
          r.forEach(e => {
            [...e.parentElement.children].filter(t => t !== e && !t.inert).forEach(e => {
              e.inert = true, t.add(e);
            });
          });
        },
        n = () => {
          (r.forEach(e => {
            e.inert = false;
          }), y.current && !y.current.disabled) ? y.current.focus() : E.focus();
        };
      i(), n();
      let a = new MutationObserver(() => {
        i(), e.contains(document.activeElement) || n();
      });
      r.forEach(e => {
        a.observe(e.parentElement, {
          childList: true
        }), a.observe(e, {
          attributeFilter: ["inert"]
        });
      });
      let l = t => {
        if ("Tab" === t.key) {
          t.preventDefault(), n();
          return;
        }
        e.contains(t.target) || (t.stopImmediatePropagation(), t.preventDefault(), n());
      };
      return window.addEventListener("keydown", l, true), () => {
        a.disconnect(), window.removeEventListener("keydown", l, true), t.forEach(e => {
          e.inert = false;
        });
      };
    }, [mustReload, E]), (0, React.useEffect)(() => {
      if (mustReload) return x((0, ChatGenerationEventsApi.A)()), (0, ChatGenerationEventsApi._)(() => queueMicrotask(() => x((0, ChatGenerationEventsApi.A)())));
    }, [mustReload]), <DialogApi.f data-element-id={"stale-version-reload-dialog"} open={mustReload} setOpen={v} showCloseButton={false} customZ={"z-[400]"}>
          {[<div ref={j} tabIndex={-1} className={"mb-5 space-y-0.5 text-center outline-none"}>
              {[<HeadlessuiReact2.F as={"h2"} className={"text-xl font-semibold text-slate-900 dark:text-white"}>
                  {<LinguiReact.O id={"zBrSTo"} />}
                </HeadlessuiReact2.F>, <HeadlessuiReact.u className={"space-y-2 text-sm font-normal text-slate-600 dark:text-slate-400"}>
                  {[<span className={"block"}>{<LinguiReact.O id={"dFIPb8"} />}</span>, <span className={"block"} aria-live={"polite"}>
                      {m ? <LinguiReact.O id={"zdoxn9"} /> : <LinguiReact.O id={"vBdqsN"} />}
                    </span>]}
                </HeadlessuiReact.u>]}
            </div>, <div className={"flex flex-col"}>
              {<ThemedButton ref={y} data-element-id={"stale-version-reload-button"} type={"button"} disabled={m || k} onClick={() => {
          p(true), reloadToLatestVersion();
        }}>
                  {[m || k ? <LoadingSpinner className={"h-4 w-4"} aria-hidden={"true"} /> : null, k ? <LinguiReact.O id={"zfx4nP"} /> : <LinguiReact.O id={"tF5Smn"} />]}
                </ThemedButton>}
            </div>]}
        </DialogApi.f>;
  }
};
export { StaleVersionReloadDialogApi };
