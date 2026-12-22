import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { SignOutIcon } from "../Account.jsx";
import { KeyVerticalIcon } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { resolveApiOrigin, registerPasskey } from "../ChatUtilities.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { captureException } from "@sentry/browser";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import * as React from "react";
import { CloudSubscription } from "./CloudSubscription.jsx";
import { CloudSyncStripeSubscriptionItemView } from "./CloudSyncStripeSubscriptionItemView.jsx";
import { SettingsSyncOptionCheckboxView } from "./SettingsSyncOptionCheckboxView.jsx";
import { CloudStorageTitleButtonView } from "./CloudStorageTitleButtonView.jsx";
import { DeleteCloudSyncAccountDialogView } from "./DeleteCloudSyncAccountDialogView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { MenuItemButton } from "../components/ui/MenuItemButton.jsx";
import { RedSmallBlock } from "../components/common/RedSmallBlock.jsx";
import { DisclosureGroup } from "../components/common/DisclosureGroup.jsx";
export function SettingsCloudAccountSyncButtonView({
  cloudUser,
  showSyncSettings,
  allowCloudSubscription,
}) {
  let { i18n } = useLingui(),
    { sync, syncLoading } = useSession(),
    {
      stripeSubscriptions,
      paddleSubscriptions,
      loaded,
      loading,
      error,
      refresh,
    } = (({ enabled = true } = {}) => {
      let [state, setState] = React.useState(null),
        [flag, setFlag] = React.useState(false),
        [state2, setState2] = React.useState(null),
        callback = React.useCallback(async () => {
          try {
            setFlag(true);
            setState2(null);
            let response = await fetch(
              resolveApiOrigin() + "/api/cloud/subscriptions",
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization:
                    "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                },
              },
            );
            if (response.status >= 400) {
              let data = await response.json();
              setState2(
                handleI18nMessage({
                  i18n: CoreI18n,
                  message: data.userMessage,
                }) ||
                  CoreI18n._({
                    id: "fWsBTs",
                  }),
              );
              return;
            }
            if (!response.ok)
              return void setState2(
                CoreI18n._({
                  id: "fWsBTs",
                }),
              );
            setState(await response.json());
          } catch (error2) {
            console.error("failed to load cloud subscriptions", error2);
            setState2(
              CoreI18n._({
                id: "fWsBTs",
              }),
            );
          } finally {
            setFlag(false);
          }
        }, []);
      React.useEffect(() => {
        enabled && callback();
      }, [enabled, callback]);
      return {
        stripeSubscriptions: state?.stripeSubscriptions || [],
        paddleSubscriptions: state?.paddleSubscriptions || [],
        loaded: !!state,
        loading: flag,
        error: state2,
        refresh: callback,
      };
    })(),
    [isDisabled, setIsDisabled] = React.useState(false),
    [isOpen, setIsOpen] = React.useState(false),
    filtered = stripeSubscriptions.filter(
      (stripeSubscription) =>
        stripeSubscription.data?.status === "active" &&
        !stripeSubscription.data?.cancel_at_period_end,
    ),
    filtered2 = stripeSubscriptions.filter(
      (stripeSubscription) =>
        stripeSubscription.data?.status !== "active" ||
        stripeSubscription.data?.cancel_at_period_end,
    ),
    filtered3 = paddleSubscriptions.filter(
      (paddleSubscription) =>
        paddleSubscription.status === "active" &&
        paddleSubscription.scheduledChange?.action !== "cancel",
    ),
    _ = paddleSubscriptions.filter(
      (paddleSubscription) =>
        paddleSubscription.status !== "active" ||
        paddleSubscription.scheduledChange?.action === "cancel",
    ),
    isMissing = cloudUser && !cloudUser.orgID,
    matches = filtered3.length > 0,
    items = matches ? stripeSubscriptions : filtered2,
    handleClick = async () => {
      try {
        setIsDisabled(true);
        await registerPasskey();
        setIsDisabled(false);
        toast.success(
          CoreI18n._({
            id: "6S1Z-G",
          }),
        );
      } catch (error2) {
        console.log("error", error2);
        toast.error(
          handleI18nMessage({
            i18n,
            message: error2.message,
          }) ||
            CoreI18n._({
              id: "a5ufwY",
            }),
        );
        setIsDisabled(false);
      }
    },
    handleClick2 = async () => {
      if (
        window.confirm(
          CoreI18n._({
            id: "vexTdH",
          }),
        )
      ) {
        console.log("Logging out from all other devices");
        try {
          setIsDisabled(true);
          let response = await fetch(
            resolveApiOrigin() + "/api/cloud/account/revoke-other-sessions",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
              },
            },
          );
          if (!response.ok) {
            toast.error(
              CoreI18n._({
                id: "64HoIg",
              }),
            );
            setIsDisabled(false);
            return;
          }
          let newToken = (await response.json()).newToken;
          newToken &&
            JsCookieJsCookie.set("typingmindcloud_token", newToken, {
              expires: 180,
              sameSite: "lax",
              secure: true,
            });
          setIsDisabled(false);
          toast.success(
            CoreI18n._({
              id: "0rQZyt",
            }),
          );
        } catch (error2) {
          console.error("revoke sessions failed", error2);
          toast.error(
            CoreI18n._({
              id: "64HoIg",
            }),
          );
          setIsDisabled(false);
          captureException(error2);
        }
      }
    };
  return (
    <Stack space="5">
      <Column
        gap="4"
        padding="4"
        className="bg-slate-50 dark:bg-white/5"
        rounded="xl"
      >
        <SplitRow gap="2">
          <Paragraph className="leading-none" scale="base" weight="medium">
            <Trans id="AeXO77" />
          </Paragraph>
          <IconButton
            data-element-id="settings-cloud-account-sync-button"
            type="button"
            onClick={() => {
              sync();
              refresh();
            }}
            disabled={syncLoading || loading}
            data-tooltip-id="global"
            data-tooltip-content={CoreI18n._({
              id: "lCF0wC",
            })}
            data-tooltip-place="top"
            variant="ghost"
            mutedWhenDisabled
            rounded="lg"
            layout="inlineCenter"
            transition="colors"
            box="square"
            antialiased
            outlineOffset
            className="text-slate-900 dark:text-white focus-visible:outline-slate-600"
          >
            <RefreshIcon
              className={`w-4 h-4 ${syncLoading || loading ? "animate-spin" : ""}`}
            />
          </IconButton>
        </SplitRow>
        <Row textAlign="start" gap="2" fitWidth>
          <UserOutlineIcon className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-300" />
          <Text flex className="flex-col" grow>
            <Text tone="strong" className="break-all">
              {cloudUser?.email || cloudUser?.externalUserID}
            </Text>
          </Text>
          <Menu as="div" className="relative">
            <MenuButton
              data-element-id="settings-cloud-account-menu-button"
              disabled={isDisabled}
              className="-ms-1 text-slate-900 dark:text-white hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/10 dark:active:bg-white/20 antialiased p-2 rounded-lg justify-center items-center gap-1.5 inline-flex text-center text-sm font-semibold leading-5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors focus-visible:outline-slate-600 aspect-square"
            >
              <MoreVerticalIcon className="w-3.5 h-3.5" />
            </MenuButton>
            <MenuItems
              data-element-id="settings-cloud-account-menu"
              anchor="bottom end"
              className="mt-1 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] absolute top-full z-50 max-w-[200px] sm:min-w-[200px] rounded-[16px] bg-white shadow-lg focus:outline-none"
            >
              <MenuItem>
                <Button
                  data-element-id="settings-cloud-account-add-passkey-menu-item"
                  onClick={handleClick}
                  disabled={isDisabled}
                  scale="sm"
                  menuFocus
                  fullWidth
                  rounded="tenPx"
                  antialiased
                  className="flex-none"
                  layout="row"
                  gap="2"
                  truncate
                  padding="slim"
                  cursor="pointer"
                  extraClassName="hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                >
                  {isDisabled ? (
                    <LoadingSpinner />
                  ) : (
                    <KeyVerticalIcon className="w-4 h-4 shrink-0" />
                  )}
                  <Trans id="9iRvvH" />
                </Button>
              </MenuItem>
              <MenuItem>
                <MenuItemButton
                  data-element-id="settings-cloud-account-logout-others-menu-item"
                  onClick={handleClick2}
                  disabled={isDisabled}
                  variant="menuDanger"
                  menuFocus
                  rounded="tenPx"
                  layout="row"
                  gap="2"
                  scale="sm"
                  padding="slim"
                  cursor="pointer"
                  truncate
                  antialiased
                  className="flex-none"
                >
                  {isDisabled ? (
                    <LoadingSpinner />
                  ) : (
                    <SignOutIcon className="w-4 h-4 shrink-0" />
                  )}
                  <Trans id="8EbbNt" />
                </MenuItemButton>
              </MenuItem>
              {isMissing ? (
                <MenuItem>
                  <MenuItemButton
                    data-element-id="settings-cloud-account-delete-menu-item"
                    onClick={() => setIsOpen(true)}
                    disabled={isDisabled}
                    variant="menuDanger"
                    menuFocus
                    rounded="tenPx"
                    layout="row"
                    gap="2"
                    scale="sm"
                    padding="slim"
                    cursor="pointer"
                    truncate
                    antialiased
                    className="flex-none"
                  >
                    <TrashIcon className="w-4 h-4 shrink-0" />
                    <Trans id="ZDGm40" />
                  </MenuItemButton>
                </MenuItem>
              ) : null}
            </MenuItems>
          </Menu>
        </Row>
        {loading && !loaded ? (
          <Stack layout="row" align="center" justify="center" py="2">
            <LoadingSpinner />
          </Stack>
        ) : error ? (
          <RedSmallBlock>{error}</RedSmallBlock>
        ) : stripeSubscriptions.length || paddleSubscriptions.length ? (
          <Stack space="5">
            {filtered3.map((item, index) => (
              <CloudSubscription subscription={item} key={`paddle-${index}`} />
            ))}
            {(matches ? [] : filtered).map((item) => (
              <CloudSyncStripeSubscriptionItemView
                subscription={item}
                key={item.id}
              />
            ))}
            {items.length + _.length > 0 ? (
              <DisclosureGroup>
                <summary className="cursor-pointer flex flex-row items-center justify-start gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                  <ChevronRightIcon className="w-3 h-3 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90" />
                  <Trans id="WaWtCC" />
                </summary>
                <Stack mt="3" space="5">
                  {_.map((item, index) => (
                    <CloudSubscription
                      subscription={item}
                      key={`paddle-inactive-${index}`}
                    />
                  ))}
                  {items.map((item) => (
                    <CloudSyncStripeSubscriptionItemView
                      subscription={item}
                      key={item.id}
                    />
                  ))}
                </Stack>
              </DisclosureGroup>
            ) : null}
          </Stack>
        ) : null}
      </Column>
      {showSyncSettings ? <SettingsSyncOptionCheckboxView /> : null}
      {allowCloudSubscription ? <CloudStorageTitleButtonView /> : null}
      {isMissing ? (
        <DeleteCloudSyncAccountDialogView
          open={isOpen}
          setOpen={setIsOpen}
          cloudUser={cloudUser}
        />
      ) : null}
    </Stack>
  );
}
