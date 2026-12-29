import { type PopoverTriggerProps, PopoverTrigger } from "../../shared/ui/PopoverTrigger.tsx";
import { type PopoverCardProps, PopoverCard } from "../../shared/ui/PopoverCard.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { tooltip } from "../../shared/ui/tooltip.ts";
import { LAST_VERSION_DATE_KEY } from "./changelogConstants.ts";
import { CHANGELOG_URL } from "./changelogFeed.ts";
import { NewVersionAlert } from "./NewVersionAlert.tsx";
import { fetchChangelogFeed } from "./fetchChangelogFeed.ts";
import { RocketIcon } from "../../shared/icons/RocketIcon.tsx";
import { isWideViewport } from "../../shared/utils/browser.ts";
import { isStaleVersion, onStaleVersionBanner } from "../chat/generation/ChatGenerationEvents.ts";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.ts";
import { useTextDirection } from "../../i18n/useTextDirection.ts";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Transition } from "@headlessui/react";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { WorkspaceUpdates } from "./WorkspaceUpdates.tsx";

import { CenteredPopover } from "./ui/CenteredPopover.tsx";
import { PingRing } from "../../shared/ui/text/PingRing.tsx";

function useNewVersionAvailable(vercelGitSHA: any) {
  const [isStale, setIsStale] = useState(false);
  useEffect((): any => {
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
      const todayDate = new Date().toISOString().slice(0, 10);
      if (storedValue !== todayDate) {
        try {
          const response = await fetch("/api/version");
          if (!response.ok) throw Error("Failed to fetch version");
          if ((await response.json()).vercelGitSHA !== vercelGitSHA) {
            setIsStale(true);
          }
          window.localStorage.setItem(LAST_VERSION_DATE_KEY, todayDate);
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

function useChangelogUpdates({ limit, locale }: { limit: number; locale: string }) {
  const [updates, setUpdates] = useState<any>([]);
  const [changelog, setChangelog] = useState<{ locale: string; homeURL: any } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const loadedUpdatesRef = useRef<{ locale: string } | null>(null);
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

interface ChangelogButtonProps {
  showChangelog: boolean;
  currentVersion: any;
  small?: boolean;
}

export function ChangelogButton({
  showChangelog,
  currentVersion,
  small = false,
}: ChangelogButtonProps) {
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
    ? CoreI18n._("New update available!")
    : CoreI18n._("What's new");
  const beforeEnter = showChangelog ? loadUpdates : undefined;
  return (
    <CenteredPopover>
      {({ open }) => (
        <>
          <WorkspaceChangelogButton
            aria-label={label}
            data-element-id="workspace-changelog-button"
            {...tooltip(label, { place: inlineEndPlace, hidden: open })}
            onPointerEnter={beforeEnter}
            onFocus={beforeEnter}
            open={open}
            alwaysDark={resolvedSidebarTheme === "always-dark"}
          >
            <RocketIcon className="w-[18px] h-[18px] shrink-0" />
            {newVersionAvailable ? (
              <span className="h-2 w-2 flex absolute bottom-1.5 end-1.5">
                <PingRing className="bg-blue-500 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
              </span>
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
              className="w-[calc(100vw-16px)] sm:w-[380px]"
              small={small}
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
                <div className="p-1.5">
                  <NewVersionAlert />
                </div>
              )}
            </WorkspaceChangelogPanel>
          </Transition>
        </>
      )}
    </CenteredPopover>
  );
}

function getColors({ open, alwaysDark }: { open: boolean; alwaysDark: boolean }) {
  if (alwaysDark) {
    return open ? "text-white bg-white/20" : "text-white/70 sm:hover:bg-white/20";
  }
  return open
    ? "text-slate-900 bg-slate-900/20 dark:text-white dark:bg-white/20"
    : "text-slate-900/70 sm:hover:bg-slate-900/20 dark:text-white/70 sm:dark:hover:bg-white/20";
}

type WorkspaceChangelogButtonProps = Omit<PopoverTriggerProps, "open" | "alwaysDark"> & {
  open: boolean;
  alwaysDark: boolean;
};

function WorkspaceChangelogButton({ open, alwaysDark, ...props }: WorkspaceChangelogButtonProps) {
  return (
    <PopoverTrigger
      className={joinClassNames(
        "flex items-center justify-center h-9 w-9 rounded-[10px] transition-colors cursor-default shrink-0 relative focus:outline-0",
        getColors({ open, alwaysDark }),
      )}
      {...props}
    />
  );
}

function WorkspaceChangelogPanel({
  small,
  ...props
}: Omit<PopoverCardProps, "small"> & { small: boolean }) {
  return (
    <PopoverCard
      surface="popup"
      {...props}
      className={joinClassNames(
        "flex flex-col rounded-2xl z-[70] [--anchor-gap:20px] [--anchor-padding:8px]",
        small ? "md:[--anchor-gap:15px]" : "md:[--anchor-gap:25px]",
        props.className,
      )}
    />
  );
}
