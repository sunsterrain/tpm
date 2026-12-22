import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { SidebarIconButton } from "../../ui/SidebarIconButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { Trans } from "@lingui/react";
import { Column } from "../../components/ui/Column.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
export function PluginsOauthDisconnectButton({
  loading,
  authenticated,
  error,
  onAuthenticate,
  onDisconnect,
}) {
  return loading ? (
    <LoadingSpinner />
  ) : (
    <Column gap="2">
      {authenticated ? (
        <SplitRow
          gap="4"
          className="bg-slate-50 dark:bg-white/5"
          padding="4"
          rounded="xl"
        >
          <Paragraph
            grow
            layout="row"
            gap="1"
            scale="sm"
            className="text-slate-700 dark:text-slate-200"
          >
            <SidebarIconButton className="w-4 h-4 shrink-0 text-green-600 dark:text-green-400" />
            <Trans id="v6qdxF" /* You are connected. */ />
          </Paragraph>
          <ConfirmationButton
            data-element-id="plugins-oauth-disconnect-button"
            onConfirmed={onDisconnect}
            className="h-10 px-4 rounded-xl text-sm font-semibold whitespace-nowrap text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 inline-flex items-center justify-center transition-colors"
          >
            <Trans id="-K0AvT" /* Disconnect */ />
          </ConfirmationButton>
        </SplitRow>
      ) : (
        <SplitRow
          gap="4"
          className="bg-blue-50 dark:bg-blue-400/20"
          padding="4"
          rounded="xl"
        >
          <Paragraph
            grow
            scale="sm"
            className="text-slate-700 dark:text-slate-200"
          >
            <Trans
              id="ABRN9T" /* You are not connected. Please authenticate to use this plugin. */
            />
          </Paragraph>
          <ThemedButton
            data-element-id="plugins-oauth-authenticate-button"
            onClick={onAuthenticate}
            theme="slate"
            className="whitespace-nowrap"
          >
            <ArrowRightIcon className="w-5 h-5" />
            <Trans id="OiEBnL" /* Authenticate now */ />
          </ThemedButton>
        </SplitRow>
      )}
      {error ? (
        <Paragraph scale="sm" tone="danger">
          {error}
        </Paragraph>
      ) : null}
    </Column>
  );
}
