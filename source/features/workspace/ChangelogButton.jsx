import { LAST_VERSION_DATE_KEY } from "./changelogConstants.js";
import { CHANGELOG_URL } from "./changelogFeed.js";
import { NewVersionAlert } from "./NewVersionAlert.jsx";
import { fetchChangelogFeed } from "./fetchChangelogFeed.js";
import { RocketIcon } from "../../shared/icons/RocketIcon.jsx";
import { isWideViewport } from "../../shared/utils/browser.js";
import { isStaleVersion, onStaleVersionBanner } from "../chat/generation/ChatGenerationEvents.js";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.js";
import { useTextDirection } from "../../i18n/useTextDirection.js";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Transition } from "@headlessui/react";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { WorkspaceUpdates } from "./WorkspaceUpdates.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { CenteredPopover } from "./ui/CenteredPopover.jsx";
import { PingRing } from "../../shared/ui/text/PingRing.jsx";
import {
  ChangelogDot,
  ChangelogDotFrame,
  WorkspaceChangelogButton,
  WorkspaceChangelogPanel,
} from "./ChangelogButtonElements.jsx";

function useNewVersionAvailable(vercelGitSHA) {
  const [isStale, setIsStale] = useState(false);
  useEffect(() => {
    if (isStaleVersion()) {
      setIsStale(true);
      return;
    }
    return onStaleVersionBanner(() => setIsStale(true));
  }, []);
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
      document.removeEventListener("visibilitychange", handleVisibilitychange);
    };
  }, [vercelGitSHA]);
  return isStale;
}

function getChangelogButtonColors({ sidebarTheme, open }) {
  return sidebarTheme === "always-dark"
    ? open
      ? "text-white bg-white/20"
      : "text-white/70 sm:hover:bg-white/20"
    : open
      ? "text-slate-900 bg-slate-900/20 dark:text-white dark:bg-white/20"
      : "text-slate-900/70 sm:hover:bg-slate-900/20 dark:text-white/70 sm:dark:hover:bg-white/20";
}

function useChangelogUpdates({ limit, locale }) {
  const [updates, setUpdates] = useState([]);
  const [changelog, setChangelog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const loadedUpdatesRef = useRef(null);
  const shouldReloadUpdates = useRef(false);
  const loadUpdates = useCallback(() => {
    if (loadedUpdatesRef.current !== null && loadedUpdatesRef.current.locale === locale) return;
    shouldReloadUpdates.current = true;
    setLoading(true);
    setError(false);
    const options = {
      locale,
    };
    loadedUpdatesRef.current = options;
    fetchChangelogFeed({
      locale,
    }).then(
      (result) => {
        if (loadedUpdatesRef.current === options) {
          if (result.isFallback) {
            loadedUpdatesRef.current = null;
          }
          setUpdates(result.updates.slice(0, limit));
          setChangelog({
            locale,
            homeURL: result.homeURL,
          });
          setLoading(false);
        }
      },
      () => {
        if (loadedUpdatesRef.current === options) {
          loadedUpdatesRef.current = null;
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
  const isChangelogInLocale = changelog !== null && changelog.locale === locale;
  let homeURL = null;
  if (isChangelogInLocale) {
    homeURL = changelog.homeURL;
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
}

export function ChangelogButton({ showChangelog, currentVersion, small = false }) {
  const { inlineEndPlace } = useTextDirection();
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const newVersionAvailable = useNewVersionAvailable(currentVersion);
  const { i18n } = useLingui();
  const { updates, homeURL, loading, error, loadUpdates } = useChangelogUpdates({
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
    <CenteredPopover>
      {({ open }) => (
        <>
          <WorkspaceChangelogButton
            aria-label={label}
            data-element-id="workspace-changelog-button"
            data-tooltip-id="global"
            data-tooltip-content={label}
            data-tooltip-hidden={open}
            data-tooltip-place={inlineEndPlace}
            onPointerEnter={beforeEnter}
            onFocus={beforeEnter}
            className={joinClassNames(
              getChangelogButtonColors({
                sidebarTheme: resolvedSidebarTheme,
                open,
              }),
            )}
          >
            <RocketIcon className="h-[18px] w-[18px] shrink-0" />
            {newVersionAvailable ? (
              <ChangelogDotFrame>
                <PingRing className="bg-blue-500 motion-reduce:animate-none" />
                <ChangelogDot />
              </ChangelogDotFrame>
            ) : null}
          </WorkspaceChangelogButton>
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
            <WorkspaceChangelogPanel
              data-element-id="workspace-changelog-panel"
              anchor={isWideViewport() ? "right end" : "top end"}
              className={joinClassNames(
                "[--anchor-gap:20px] [--anchor-padding:8px] w-[calc(100vw-16px)] sm:w-[380px]",
                small ? "md:[--anchor-gap:15px]" : "md:[--anchor-gap:25px]",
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
            </WorkspaceChangelogPanel>
          </Transition>
        </>
      )}
    </CenteredPopover>
  );
}
