import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Trans } from "@lingui/react";
import { Column } from "../../shared/ui/Column.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { StatLabel } from "../../shared/ui/text/StatLabel.tsx";
import { ConnectedAccountIcon } from "./ConnectedAccountIcon.tsx";
import type { MouseEvent } from "react";

interface PluginOAuthConnectionNoticeProps {
  loading: boolean;
  authenticated: boolean;
  error?: string | null;
  onAuthenticate: (event: MouseEvent<any>) => void;
  onDisconnect: () => Promise<void>;
}

export function PluginOAuthConnectionNotice({
  loading,
  authenticated,
  error,
  onAuthenticate,
  onDisconnect,
}: PluginOAuthConnectionNoticeProps) {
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
        <SplitRow gap="4" fill="blue-50 | blue-400/20" padding="4" rounded="xl">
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
            <ArrowRightIcon size="5" />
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
