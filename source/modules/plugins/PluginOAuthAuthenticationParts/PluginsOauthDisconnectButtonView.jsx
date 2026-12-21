import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { SidebarIconButton } from "../../ui/SidebarIconButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function PluginsOauthDisconnectButtonView({
  loading,
  authenticated,
  error,
  onAuthenticate,
  onDisconnect,
}) {
  return loading ? (
    <LoadingSpinner />
  ) : (
    <Stack layout="column" gap="2">
      {authenticated ? (
        <Stack
          layout="row"
          align="center"
          justify="between"
          gap="4"
          padding="4"
          rounded="xl"
          className="bg-slate-50 dark:bg-white/5"
        >
          <Text
            as="p"
            scale="sm"
            layout="row"
            gap="1"
            className="flex-1 text-slate-700 dark:text-slate-200"
          >
            <SidebarIconButton className="w-4 h-4 shrink-0 text-green-600 dark:text-green-400" />
            <Trans id="v6qdxF" />
          </Text>
          <ConfirmationButton
            data-element-id="plugins-oauth-disconnect-button"
            onConfirmed={onDisconnect}
            className="h-10 px-4 rounded-xl text-sm font-semibold whitespace-nowrap text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 inline-flex items-center justify-center transition-colors"
          >
            <Trans id="-K0AvT" />
          </ConfirmationButton>
        </Stack>
      ) : (
        <Stack
          layout="row"
          align="center"
          justify="between"
          gap="4"
          padding="4"
          rounded="xl"
          className="bg-blue-50 dark:bg-blue-400/20"
        >
          <p className="flex-1 text-sm text-slate-700 dark:text-slate-200">
            <Trans id="ABRN9T" />
          </p>
          <ThemedButton
            data-element-id="plugins-oauth-authenticate-button"
            onClick={onAuthenticate}
            theme="slate"
            className="whitespace-nowrap"
          >
            <ArrowRightIcon className="w-5 h-5" />
            <Trans id="OiEBnL" />
          </ThemedButton>
        </Stack>
      )}
      {error ? (
        <Text as="p" tone="danger" scale="sm">
          {error}
        </Text>
      ) : null}
    </Stack>
  );
}
