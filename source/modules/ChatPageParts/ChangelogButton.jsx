import {
  LAST_VERSION_DATE_KEY,
  fetchChangelogFeed,
  CHANGELOG_URL,
  NewVersionAlertView,
} from "../ChatPage.jsx";
import { RocketIcon } from "../Account.jsx";
import { joinClassNames, isWideViewport } from "../ChatUtilities.jsx";
import {
  isStaleVersion,
  onStaleVersionBanner,
} from "../chat/ChatGenerationEvents.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
import { TextDirectionHook } from "../i18n/TextDirectionHook.jsx";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { WorkspaceUpdates } from "./WorkspaceUpdates.jsx";
export function ChangelogButton({
  showChangelog,
  currentVersion,
  small = false,
}) {
  let { inlineEndPlace } = TextDirectionHook(),
    [n] = SidebarThemeHook(FOLLOW_APP_THEME),
    i = (function (e) {
      let [t, s] = React.useState(false);
      React.useEffect(
        () =>
          isStaleVersion() ? void s(true) : onStaleVersionBanner(() => s(true)),
        [],
      );
      React.useEffect(() => {
        if (!e) return;
        let t = async () => {
            let t = window.localStorage.getItem(LAST_VERSION_DATE_KEY),
              a = new Date().toISOString().slice(0, 10);
            if (t !== a)
              try {
                let t = await fetch("/api/version");
                if (!t.ok) throw Error("Failed to fetch version");
                (await t.json()).vercelGitSHA !== e && s(true);
                window.localStorage.setItem(LAST_VERSION_DATE_KEY, a);
              } catch (e) {
                console.error("Error checking new version:", e);
              }
          },
          a = () => {
            "visible" === document.visibilityState && t();
          };
        document.addEventListener("visibilitychange", a);
        return () => {
          document.removeEventListener("visibilitychange", a);
        };
      }, [e]);
      return t;
    })(currentVersion),
    { i18n } = useLingui(),
    { updates, homeURL, loading, error, loadUpdates } = (function ({
      limit,
      locale,
    }) {
      let [s, a] = React.useState([]),
        [n, i] = React.useState(null),
        [r, l] = React.useState(true),
        [o, d] = React.useState(false),
        c = React.useRef(null),
        u = React.useRef(false),
        m = React.useCallback(() => {
          if (null !== c.current && c.current.locale === locale) return;
          u.current = true;
          l(true);
          d(false);
          let s = {
            locale,
          };
          c.current = s;
          fetchChangelogFeed({
            locale,
          }).then(
            (n) => {
              if (c.current === s) {
                n.isFallback && (c.current = null);
                a(n.updates.slice(0, limit));
                i({
                  locale,
                  homeURL: n.homeURL,
                });
                l(false);
              }
            },
            () => {
              if (c.current === s) {
                c.current = null;
                d(true);
                l(false);
              }
            },
          );
        }, [limit, locale]);
      React.useEffect(() => {
        u.current && m();
      }, [m]);
      let h = null !== n && n.locale === locale,
        x = null;
      h ? (x = n.homeURL) : o && (x = CHANGELOG_URL);
      return {
        updates: s,
        homeURL: x,
        loading: r,
        error: o,
        loadUpdates: m,
      };
    })({
      limit: 5,
      locale: i18n.locale,
    });
  if (!showChangelog && !i) return null;
  let m = i
      ? CoreI18n._({
          id: "XXMPw3",
        })
      : CoreI18n._({
          id: "3ePd3I",
        }),
    x = showChangelog ? loadUpdates : void 0;
  return (
    <Popover className="relative flex items-center justify-center">
      {({ open }) => (
        <ReactJsxRuntime.Fragment>
          <PopoverButton
            aria-label={m}
            data-element-id="workspace-changelog-button"
            data-tooltip-id="global"
            data-tooltip-content={m}
            data-tooltip-hidden={open}
            data-tooltip-place={inlineEndPlace}
            onPointerEnter={x}
            onFocus={x}
            className={joinClassNames(
              (({ sidebarTheme, open: t }) =>
                "always-dark" === sidebarTheme
                  ? t
                    ? "text-white bg-white/20"
                    : "text-white/70 sm:hover:bg-white/20"
                  : t
                    ? "text-slate-900 bg-slate-900/20 dark:text-white dark:bg-white/20"
                    : "text-slate-900/70 sm:hover:bg-slate-900/20 dark:text-white/70 sm:dark:hover:bg-white/20")(
                {
                  sidebarTheme: n,
                  open,
                },
              ),
              "relative flex h-9 w-9 shrink-0 cursor-default items-center justify-center rounded-[10px] transition-colors focus:outline-0",
            )}
          >
            <RocketIcon className="h-[18px] w-[18px] shrink-0" />
            {i ? (
              <span className="absolute bottom-1.5 end-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
              </span>
            ) : null}
          </PopoverButton>
          <Transition
            as={React.Fragment}
            beforeEnter={x}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <PopoverPanel
              data-element-id="workspace-changelog-panel"
              anchor={isWideViewport() ? "right end" : "top end"}
              className={joinClassNames(
                small ? "md:[--anchor-gap:15px]" : "md:[--anchor-gap:25px]",
                "[--anchor-gap:20px] [--anchor-padding:8px] z-[70] flex w-[calc(100vw-16px)] flex-col rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 focus:outline-none sm:w-[380px] dark:bg-[--main-dark-popup-color] dark:ring-white/[15%]",
              )}
            >
              {showChangelog ? (
                <WorkspaceUpdates
                  updates={updates}
                  homeURL={homeURL}
                  loading={loading}
                  error={error}
                  onRetry={loadUpdates}
                  newVersionAvailable={i}
                />
              ) : (
                <div className="p-1.5">
                  <NewVersionAlertView />
                </div>
              )}
            </PopoverPanel>
          </Transition>
        </ReactJsxRuntime.Fragment>
      )}
    </Popover>
  );
}
