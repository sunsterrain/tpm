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
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredPopover } from "./ui/CenteredPopover.tsx";
import { PingRing } from "../../shared/ui/text/PingRing.tsx";
import {
  ChangelogDot,
  ChangelogDotFrame,
  WorkspaceChangelogButton,
  WorkspaceChangelogPanel,
} from "./ChangelogButtonElements.tsx";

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
            {...tooltip(label, { place: inlineEndPlace, hidden: open })}
            onPointerEnter={beforeEnter}
            onFocus={beforeEnter}
            open={open}
            alwaysDark={resolvedSidebarTheme === "always-dark"}
          >
            <RocketIcon size="18px" noShrink />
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
              w="calc(100vw-16px)"
              wSm="380px"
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
