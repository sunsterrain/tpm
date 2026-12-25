import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Trans } from "@lingui/react";
import { Column } from "../../shared/ui/Column.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { StatLabel } from "../../shared/ui/text/StatLabel.jsx";
import { ConnectedAccountIcon } from "./ConnectedAccountIcon.jsx";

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
        <SplitRow gap="4" fill="mist" padding="4" rounded="xl">
          <StatLabel grow tone="heading">
            <ConnectedAccountIcon />
            <Trans id="v6qdxF" /* You are connected. */ />
          </StatLabel>
          <ConfirmationButton
            data-element-id="plugins-oauth-disconnect-button"
            onConfirmed={onDisconnect}
            layout="inlineCenter"
            tone="danger"
            hoverFill="danger"
            rounded="xl"
            weight="semibold"
            transition="colors"
            scale="sm"
            padding="wide"
            wrap="nowrap"
            h="10"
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
          <Paragraph grow scale="sm" tone="heading">
            <Trans
              id="ABRN9T" /* You are not connected. Please authenticate to use this plugin. */
            />
          </Paragraph>
          <ThemedButton
            data-element-id="plugins-oauth-authenticate-button"
            onClick={onAuthenticate}
            theme="slate"
            nowrap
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
