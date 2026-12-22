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
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function ChangelogButton({
  showChangelog,
  currentVersion,
  small = false,
}) {
  let { inlineEndPlace } = TextDirectionHook(),
    [value] = SidebarThemeHook(FOLLOW_APP_THEME),
    newVersionAvailable = (function (value2) {
      let [flag, setFlag] = React.useState(false);
      React.useEffect(
        () =>
          isStaleVersion()
            ? void setFlag(true)
            : onStaleVersionBanner(() => setFlag(true)),
        [],
      );
      React.useEffect(() => {
        if (!value2) return;
        let callback = async () => {
            let storedValue = window.localStorage.getItem(
                LAST_VERSION_DATE_KEY,
              ),
              sliced = new Date().toISOString().slice(0, 10);
            if (storedValue !== sliced)
              try {
                let response = await fetch("/api/version");
                if (!response.ok) throw Error("Failed to fetch version");
                (await response.json()).vercelGitSHA !== value2 &&
                  setFlag(true);
                window.localStorage.setItem(LAST_VERSION_DATE_KEY, sliced);
              } catch (error2) {
                console.error("Error checking new version:", error2);
              }
          },
          handleVisibilitychange = () => {
            document.visibilityState === "visible" && callback();
          };
        document.addEventListener("visibilitychange", handleVisibilitychange);
        return () => {
          document.removeEventListener(
            "visibilitychange",
            handleVisibilitychange,
          );
        };
      }, [value2]);
      return flag;
    })(currentVersion),
    { i18n } = useLingui(),
    { updates, homeURL, loading, error, loadUpdates } = (function ({
      limit,
      locale,
    }) {
      let [items, setItems] = React.useState([]),
        [state, setState] = React.useState(null),
        [flag, setFlag] = React.useState(true),
        [flag2, setFlag2] = React.useState(false),
        ref = React.useRef(null),
        ref2 = React.useRef(false),
        callback = React.useCallback(() => {
          if (ref.current !== null && ref.current.locale === locale) return;
          ref2.current = true;
          setFlag(true);
          setFlag2(false);
          let options = {
            locale,
          };
          ref.current = options;
          fetchChangelogFeed({
            locale,
          }).then(
            (result) => {
              if (ref.current === options) {
                result.isFallback && (ref.current = null);
                setItems(result.updates.slice(0, limit));
                setState({
                  locale,
                  homeURL: result.homeURL,
                });
                setFlag(false);
              }
            },
            () => {
              if (ref.current === options) {
                ref.current = null;
                setFlag2(true);
                setFlag(false);
              }
            },
          );
        }, [limit, locale]);
      React.useEffect(() => {
        ref2.current && callback();
      }, [callback]);
      let matches = state !== null && state.locale === locale,
        value2 = null;
      matches ? (value2 = state.homeURL) : flag2 && (value2 = CHANGELOG_URL);
      return {
        updates: items,
        homeURL: value2,
        loading: flag,
        error: flag2,
        loadUpdates: callback,
      };
    })({
      limit: 5,
      locale: i18n.locale,
    });
  if (!showChangelog && !newVersionAvailable) return null;
  let value3 = newVersionAvailable
      ? CoreI18n._({
          id: "XXMPw3",
        })
      : CoreI18n._({
          id: "3ePd3I",
        }),
    value4 = showChangelog ? loadUpdates : undefined;
  return (
    <Popover className="relative flex items-center justify-center">
      {({ open }) => (
        <ReactJsxRuntime.Fragment>
          <PopoverButton
            aria-label={value3}
            data-element-id="workspace-changelog-button"
            data-tooltip-id="global"
            data-tooltip-content={value3}
            data-tooltip-hidden={open}
            data-tooltip-place={inlineEndPlace}
            onPointerEnter={value4}
            onFocus={value4}
            className={joinClassNames(
              (({ sidebarTheme, open: open2 }) =>
                sidebarTheme === "always-dark"
                  ? open2
                    ? "text-white bg-white/20"
                    : "text-white/70 sm:hover:bg-white/20"
                  : open2
                    ? "text-slate-900 bg-slate-900/20 dark:text-white dark:bg-white/20"
                    : "text-slate-900/70 sm:hover:bg-slate-900/20 dark:text-white/70 sm:dark:hover:bg-white/20")(
                {
                  sidebarTheme: value,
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
            as={React.Fragment}
            beforeEnter={value4}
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
                  <NewVersionAlertView />
                </Stack>
              )}
            </PopoverPanel>
          </Transition>
        </ReactJsxRuntime.Fragment>
      )}
    </Popover>
  );
}
