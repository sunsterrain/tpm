import {
  LAST_VERSION_DATE_KEY,
  fetchChangelogFeed,
  CHANGELOG_URL,
  NewVersionAlert,
} from "../ChatPage.jsx";
import { RocketIcon } from "../Account.jsx";
import { isWideViewport } from "../ChatUtilities.jsx";
import {
  isStaleVersion,
  onStaleVersionBanner,
} from "../chat/ChatGenerationEvents.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { useTextDirection } from "../i18n/TextDirectionHook.jsx";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { WorkspaceUpdates } from "./WorkspaceUpdates.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function ChangelogButton({
  showChangelog,
  currentVersion,
  small = false,
}) {
  const { inlineEndPlace } = useTextDirection();
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const newVersionAvailable = (function (vercelGitSHA) {
    const [isStale, setIsStale] = useState(false);
    useEffect(
      () =>
        isStaleVersion()
          ? void setIsStale(true)
          : onStaleVersionBanner(() => setIsStale(true)),
      [],
    );
    useEffect(() => {
      if (!vercelGitSHA) return;
      const checkForNewVersion = async () => {
        const storedValue = window.localStorage.getItem(LAST_VERSION_DATE_KEY);
        const sliced = new Date().toISOString().slice(0, 10);
        if (storedValue !== sliced) {
          try {
            const response = await fetch("/api/version");
            if (!response.ok) throw Error("Failed to fetch version");
            if ((await response.json()).vercelGitSHA !== vercelGitSHA) {
              setIsStale(true);
            }
            window.localStorage.setItem(LAST_VERSION_DATE_KEY, sliced);
          } catch (error) {
            console.error("Error checking new version:", error);
          }
        }
      };
      const handleVisibilitychange = () => {
        if (document.visibilityState === "visible") {
          checkForNewVersion();
        }
      };
      document.addEventListener("visibilitychange", handleVisibilitychange);
      return () => {
        document.removeEventListener(
          "visibilitychange",
          handleVisibilitychange,
        );
      };
    }, [vercelGitSHA]);
    return isStale;
  })(currentVersion);
  const { i18n } = useLingui();
  const { updates, homeURL, loading, error, loadUpdates } = (function ({
    limit,
    locale,
  }) {
    const [updates, setUpdates] = useState([]);
    const [state, setState] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const ref = useRef(null);
    const shouldReloadUpdates = useRef(false);
    const loadUpdates = useCallback(() => {
      if (ref.current !== null && ref.current.locale === locale) return;
      shouldReloadUpdates.current = true;
      setLoading(true);
      setError(false);
      const options = {
        locale,
      };
      ref.current = options;
      fetchChangelogFeed({
        locale,
      }).then(
        (result) => {
          if (ref.current === options) {
            if (result.isFallback) {
              ref.current = null;
            }
            setUpdates(result.updates.slice(0, limit));
            setState({
              locale,
              homeURL: result.homeURL,
            });
            setLoading(false);
          }
        },
        () => {
          if (ref.current === options) {
            ref.current = null;
            setError(true);
            setLoading(false);
          }
        },
      );
    }, [limit, locale]);
    useEffect(() => {
      if (shouldReloadUpdates.current) {
        loadUpdates();
      }
    }, [loadUpdates]);
    const matches = state !== null && state.locale === locale;
    let homeURL = null;
    if (matches) {
      homeURL = state.homeURL;
    } else if (error) {
      homeURL = CHANGELOG_URL;
    }
    return {
      updates,
      homeURL,
      loading,
      error,
      loadUpdates,
    };
  })({
    limit: 5,
    locale: i18n.locale,
  });
  if (!showChangelog && !newVersionAvailable) return null;
  const label = newVersionAvailable
    ? CoreI18n._({
        id: "XXMPw3" /* New update available! */,
      })
    : CoreI18n._({
        id: "3ePd3I" /* What's new */,
      });
  const beforeEnter = showChangelog ? loadUpdates : undefined;
  return (
    <Popover className="relative flex items-center justify-center">
      {({ open }) => (
        <>
          <PopoverButton
            aria-label={label}
            data-element-id="workspace-changelog-button"
            data-tooltip-id="global"
            data-tooltip-content={label}
            data-tooltip-hidden={open}
            data-tooltip-place={inlineEndPlace}
            onPointerEnter={beforeEnter}
            onFocus={beforeEnter}
            className={joinClassNames(
              (({ sidebarTheme, open }) =>
                sidebarTheme === "always-dark"
                  ? open
                    ? "text-white bg-white/20"
                    : "text-white/70 sm:hover:bg-white/20"
                  : open
                    ? "text-slate-900 bg-slate-900/20 dark:text-white dark:bg-white/20"
                    : "text-slate-900/70 sm:hover:bg-slate-900/20 dark:text-white/70 sm:dark:hover:bg-white/20")(
                {
                  sidebarTheme: resolvedSidebarTheme,
                  open,
                },
              ),
              "relative flex h-9 w-9 shrink-0 cursor-default items-center justify-center rounded-[10px] transition-colors focus:outline-0",
            )}
          >
            <RocketIcon className="h-[18px] w-[18px] shrink-0" />
            {newVersionAvailable ? (
              <span className="absolute bottom-1.5 end-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75 motion-reduce:animate-none" />
                <Text
                  position="relative"
                  layout="inlineFlex"
                  className="h-2 w-2"
                  rounded="full"
                  extraClassName="bg-blue-500"
                />
              </span>
            ) : null}
          </PopoverButton>
          <Transition
            as={Fragment}
            beforeEnter={beforeEnter}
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
                  newVersionAvailable={newVersionAvailable}
                />
              ) : (
                <Stack padding="1.5">
                  <NewVersionAlert />
                </Stack>
              )}
            </PopoverPanel>
          </Transition>
        </>
      )}
    </Popover>
  );
}
