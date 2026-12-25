import { Stack } from "../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { McpConnectionConnectorButton } from "./McpConnectionAuthenticationElements.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function McpAuthenticationRequired({
  authURL,
  isConnected,
  onViaTextClicked,
  viaLabel,
  via,
}) {
  return (
    <Stack grow>
      {authURL ? (
        <Stack textSize="sm">
          <p className="text-yellow-900 dark:text-yellow-200 font-medium">
            <Trans id="TOWTDS" /* Authentication Required */ />
          </p>
          <Paragraph tone="warningInk" scale="xs" mt="1">
            <Trans id="zoFe7D" /* This connection requires OAuth authentication. */ />
          </Paragraph>
        </Stack>
      ) : isConnected ? null : (
        <Stack textSize="sm">
          <Paragraph tone="heading" weight="medium">
            {onViaTextClicked ? (
              <Trans
                id="3Q-hC7"
                /* Connection Required via <0>{viaLabel}</0> */ values={{
                  viaLabel,
                }}
                components={{
                  0: (
                    <McpConnectionConnectorButton
                      data-element-id="mcp-connection-connector-button"
                      onClick={onViaTextClicked}
                    />
                  ),
                }}
              />
            ) : via ? (
              <Trans
                id="rkB_2V"
                /* Connection Required via <0>{via}</0> */ values={{
                  via,
                }}
                components={{
                  0: <Text tone="heading" weight="medium" />,
                }}
              />
            ) : (
              <Trans id="uy_Hat" /* Connection Required */ />
            )}
          </Paragraph>
          <Paragraph tone="heading" scale="xs" mt="1">
            <Trans id="iF3hpY" /* Connect to discover available tools. */ />
          </Paragraph>
        </Stack>
      )}
    </Stack>
  );
}
