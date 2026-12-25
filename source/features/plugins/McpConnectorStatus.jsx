import { StatusLabel } from "./McpConnectorSetupElements.jsx";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function McpConnectorStatus({
  isConnecting,
  connectToServer,
  savedMCPConnectorDetails,
  lastConnectorChecked,
  connectorCheckError,
  lastCheckedTimeAgo,
}) {
  return (
    <div className={""}>
      <StatusLabel>
        <span>
          <Trans id="uAQUqI" /* Status */ />
        </span>
        <LinkButton
          data-element-id="mcp-setup-status-check-button"
          onClick={async () => {
            if (!isConnecting) {
              connectToServer({
                connectorURL: savedMCPConnectorDetails.url,
                authToken: savedMCPConnectorDetails.token,
              });
            }
          }}
          weight="semibold"
          padding="iconMd"
        >
          <Trans id="vVs0rW" /* Click to check */ />
        </LinkButton>
      </StatusLabel>
      <Row justify="start" gap="2">
        {isConnecting ? (
          <LoadingSpinner />
        ) : lastConnectorChecked ? (
          connectorCheckError ? (
            <Box weight="semibold" tone="error">
              <Trans
                id="HrLM4i"
                /* Error: {connectorCheckError} */ values={{
                  connectorCheckError,
                }}
              />
            </Box>
          ) : (
            <Box weight="semibold" tone="successLight">
              <Trans id="ckH3fT" /* Ready */ />{" "}
              {lastConnectorChecked ? (
                <Text tone="captionGray" scale="xs" weight="normal">
                  <Trans
                    id="Er13Wt"
                    /* (Last checked: {lastCheckedTimeAgo}) */ values={{
                      lastCheckedTimeAgo,
                    }}
                  />
                </Text>
              ) : null}
            </Box>
          )
        ) : null}
      </Row>
    </div>
  );
}
