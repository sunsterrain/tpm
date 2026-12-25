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
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { captureException } from "@sentry/browser";
import { MenuItem } from "@headlessui/react";
import { useCallback, useEffect, useState } from "react";
import { CloudSubscription } from "./CloudSubscription.jsx";
import { CloudSyncStripeSubscriptionItem } from "./CloudSyncStripeSubscriptionItem.jsx";
import { SettingsSyncOptionCheckbox } from "./SettingsSyncOptionCheckbox.jsx";
import { CloudStorageTitleButton } from "./CloudStorageTitleButton.jsx";
import { DeleteCloudSyncAccountDialog } from "./DeleteCloudSyncAccountDialog.jsx";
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
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { SummaryLine } from "../components/ui/SummaryLine.jsx";
export function SettingsCloudAccountSyncButton({
  cloudUser,
  showSyncSettings,
  allowCloudSubscription,
}) {
  const { i18n } = useLingui();
  const { sync, syncLoading } = useSession();
  const {
    stripeSubscriptions,
    paddleSubscriptions,
    loaded,
    loading,
    error,
    refresh,
  } = (({ enabled = true } = {}) => {
    const [state, setState] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const refresh = useCallback(async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
            },
          },
        );
        if (response.status >= 400) {
          const responseData = await response.json();
          setError(
            handleI18nMessage({
              i18n: CoreI18n,
              message: responseData.userMessage,
            }) ||
              CoreI18n._({
                id: "fWsBTs" /* Something went wrong. Please try again. */,
              }),
          );
          return;
        }
        if (!response.ok) {
          setError(
            CoreI18n._({
              id: "fWsBTs" /* Something went wrong. Please try again. */,
            }),
          );
          return;
        }
        setState(await response.json());
      } catch (error) {
        console.error("failed to load cloud subscriptions", error);
        setError(
          CoreI18n._({
            id: "fWsBTs" /* Something went wrong. Please try again. */,
          }),
        );
      } finally {
        setLoading(false);
      }
    }, []);
    useEffect(() => {
      if (enabled) {
        refresh();
      }
    }, [enabled, refresh]);
    return {
      stripeSubscriptions: state?.stripeSubscriptions || [],
      paddleSubscriptions: state?.paddleSubscriptions || [],
      loaded: !!state,
      loading,
      error,
      refresh,
    };
  })();
  const [isDisabled, setIsDisabled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const filtered = stripeSubscriptions.filter(
    (stripeSubscription) =>
      stripeSubscription.data?.status === "active" &&
      !stripeSubscription.data?.cancel_at_period_end,
  );
  const filtered2 = stripeSubscriptions.filter(
    (stripeSubscription) =>
      stripeSubscription.data?.status !== "active" ||
      stripeSubscription.data?.cancel_at_period_end,
  );
  const filtered3 = paddleSubscriptions.filter(
    (paddleSubscription) =>
      paddleSubscription.status === "active" &&
      paddleSubscription.scheduledChange?.action !== "cancel",
  );
  const _ = paddleSubscriptions.filter(
    (paddleSubscription) =>
      paddleSubscription.status !== "active" ||
      paddleSubscription.scheduledChange?.action === "cancel",
  );
  const isMissing = cloudUser && !cloudUser.orgID;
  const matches = filtered3.length > 0;
  const items = matches ? stripeSubscriptions : filtered2;
  const handleClick = async () => {
    try {
      setIsDisabled(true);
      await registerPasskey();
      setIsDisabled(false);
      toast.success(
        CoreI18n._({
          id: "6S1Z-G" /* Passkey created successfully. */,
        }),
      );
    } catch (error) {
      console.log("error", error);
      toast.error(
        handleI18nMessage({
          i18n,
          message: error.message,
        }) ||
          CoreI18n._({
            id: "a5ufwY" /* Failed to create passkey. */,
          }),
      );
      setIsDisabled(false);
    }
  };
  const handleClick2 = async () => {
    if (
      window.confirm(
        CoreI18n._({
          id: "vexTdH" /* Are you sure you want to log out from all other sessions on all devices? This will also de... */,
        }),
      )
    ) {
      console.log("Logging out from all other devices");
      try {
        setIsDisabled(true);
        const response = await fetch(
          resolveApiOrigin() + "/api/cloud/account/revoke-other-sessions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
            },
          },
        );
        if (!response.ok) {
          toast.error(
            CoreI18n._({
              id: "64HoIg" /* Failed to log out from other devices. */,
            }),
          );
          setIsDisabled(false);
          return;
        }
        const newToken = (await response.json()).newToken;
        if (newToken) {
          Cookies.set("typingmindcloud_token", newToken, {
            expires: 180,
            sameSite: "lax",
            secure: true,
          });
        }
        setIsDisabled(false);
        toast.success(
          CoreI18n._({
            id: "0rQZyt" /* Logged out from all other devices. */,
          }),
        );
      } catch (error) {
        console.error("revoke sessions failed", error);
        toast.error(
          CoreI18n._({
            id: "64HoIg" /* Failed to log out from other devices. */,
          }),
        );
        setIsDisabled(false);
        captureException(error);
      }
    }
  };
  return (
    <Stack space="5">
      <Column gap="4" padding="4" fill="mist" rounded="xl">
        <SplitRow gap="2">
          <Paragraph leading="none" scale="base" weight="medium">
            <Trans id="AeXO77" /* Account */ />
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
              id: "lCF0wC" /* Refresh */,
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
            tone="strong"
            outlineColor="slateMid"
          >
            <RefreshIcon
              className={`w-4 h-4 ${syncLoading || loading ? "animate-spin" : ""}`}
            />
          </IconButton>
        </SplitRow>
        <Row textAlign="start" gap="2" fitWidth>
          <UserOutlineIcon className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-300" />
          <Text flex column grow>
            <Text tone="strong" breakAll>
              {cloudUser?.email || cloudUser?.externalUserID}
            </Text>
          </Text>
          <Dropdown position="relative">
            <MenuTrigger
              data-element-id="settings-cloud-account-menu-button"
              disabled={isDisabled}
              variant="ghost"
              layout="inlineCenter"
              mutedWhenDisabled
              tone="strong"
              rounded="lg"
              weight="semibold"
              gap="1.5"
              transition="colors"
              scale="sm"
              padding="iconMd"
              box="square"
              align="center"
              antialiased
              outlineOffset
              outlineColor="slateMid"
              leading="5"
              disabledFill="grayLight"
              className="-ms-1"
            >
              <MoreVerticalIcon className="w-3.5 h-3.5" />
            </MenuTrigger>
            <MenuPanel
              data-element-id="settings-cloud-account-menu"
              anchor="bottom end"
              surface="popup"
              placement="below"
              rounded="panel"
              padding="2"
              anchorGap="4"
              offset="1"
              layer="50"
              className="max-w-[200px] sm:min-w-[200px]"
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
                  fixedSize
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
                  <Trans id="9iRvvH" /* Add new Passkey */ />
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
                  fixedSize
                >
                  {isDisabled ? (
                    <LoadingSpinner />
                  ) : (
                    <SignOutIcon className="w-4 h-4 shrink-0" />
                  )}
                  <Trans id="8EbbNt" /* Log out of other sessions */ />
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
                    fixedSize
                  >
                    <TrashIcon className="w-4 h-4 shrink-0" />
                    <Trans id="ZDGm40" /* Delete account */ />
                  </MenuItemButton>
                </MenuItem>
              ) : null}
            </MenuPanel>
          </Dropdown>
        </Row>
        {loading && !loaded ? (
          <Stack layout="row" align="center" justify="center" py="2">
            <LoadingSpinner />
          </Stack>
        ) : error ? (
          <RedSmallBlock>{error}</RedSmallBlock>
        ) : stripeSubscriptions.length || paddleSubscriptions.length ? (
          <Stack space="5">
            {filtered3.map((subscription, index) => (
              <CloudSubscription
                subscription={subscription}
                key={`paddle-${index}`}
              />
            ))}
            {(matches ? [] : filtered).map((subscription) => (
              <CloudSyncStripeSubscriptionItem
                subscription={subscription}
                key={subscription.id}
              />
            ))}
            {items.length + _.length > 0 ? (
              <DisclosureGroup>
                <SummaryLine
                  layout="rowStart"
                  tone="soft"
                  hoverTone="body"
                  scale="sm"
                  gap="2"
                  transition="colors"
                  cursor="pointer"
                  className="flex-row"
                >
                  <ChevronRightIcon className="w-3 h-3 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90" />
                  <Trans id="WaWtCC" /* Show inactive subscriptions */ />
                </SummaryLine>
                <Stack mt="3" space="5">
                  {_.map((subscription, index) => (
                    <CloudSubscription
                      subscription={subscription}
                      key={`paddle-inactive-${index}`}
                    />
                  ))}
                  {items.map((subscription) => (
                    <CloudSyncStripeSubscriptionItem
                      subscription={subscription}
                      key={subscription.id}
                    />
                  ))}
                </Stack>
              </DisclosureGroup>
            ) : null}
          </Stack>
        ) : null}
      </Column>
      {showSyncSettings ? <SettingsSyncOptionCheckbox /> : null}
      {allowCloudSubscription ? <CloudStorageTitleButton /> : null}
      {isMissing ? (
        <DeleteCloudSyncAccountDialog
          open={isOpen}
          setOpen={setIsOpen}
          cloudUser={cloudUser}
        />
      ) : null}
    </Stack>
  );
}
