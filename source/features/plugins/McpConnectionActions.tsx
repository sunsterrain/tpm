import { Row } from "../../shared/ui/Row.tsx";
import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { Popover } from "@headlessui/react";
import { IconPopoverTrigger } from "../../shared/ui/buttons/IconPopoverTrigger.tsx";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.tsx";
import { McpConnectionMoreMenu } from "./McpConnectionAuthenticationElements.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { Trans, useLingui } from "@lingui/react";
import type { MouseEventHandler } from "react";

interface McpConnectionActionsProps {
  connect: MouseEventHandler<HTMLButtonElement>;
  isConnecting: boolean;
  disabled: boolean;
  disconnect: () => void;
  isDisconnecting: boolean;
}

export function McpConnectionActions({
  connect,
  isConnecting,
  disabled,
  disconnect,
  isDisconnecting,
}: McpConnectionActionsProps) {
  const { _ } = useLingui();
  return (
    <Row gap="2">
      <SidebarThemedIconButton
        data-element-id="mcp-connection-refresh-button"
        onClick={connect}
        disabled={isConnecting || disabled}
        icon={RefreshIcon}
        tooltipContent={_({
          id: "sEw0Tv" /* Refresh connection */,
        })}
        size="medium"
        iconClassName={isConnecting && "animate-spin"}
        followSidebarTheme={false}
      />
      <Popover className="relative">
        {({ open, close }) => (
          <>
            <IconPopoverTrigger
              data-element-id="mcp-connection-more-button"
              variant="sidebarStrong"
              mutedText="sidebarStrong"
              disabled={disabled}
              aria-label={_({
                id: "JcD7qf" /* More actions */,
              })}
            >
              <MoreVerticalIcon size="5" />
            </IconPopoverTrigger>
            <McpConnectionMoreMenu data-element-id="mcp-connection-more-menu" anchor="bottom end">
              <Stack px="1">
                <ConfirmationButton
                  data-element-id="mcp-connection-disconnect-button"
                  onConfirmed={() => {
                    disconnect();
                    close();
                  }}
                  disabled={isDisconnecting || disabled}
                  layout="row"
                  padding="md"
                  tone="danger"
                  hoverFill="danger"
                  rounded="md"
                  gap="2"
                  fullWidth
                  scale="sm"
                  align="start"
                  cursor={isDisconnecting || disabled ? "notAllowed" : undefined}
                  opacity={isDisconnecting || disabled ? "half" : undefined}
                >
                  {isDisconnecting ? (
                    <>
                      <RefreshIcon size="4" animate="spin" />
                      <span>
                        <Trans id="P1i39T" /* Disconnecting... */ />
                      </span>
                    </>
                  ) : (
                    <span>
                      <Trans id="-K0AvT" /* Disconnect */ />
                    </span>
                  )}
                </ConfirmationButton>
              </Stack>
            </McpConnectionMoreMenu>
          </>
        )}
      </Popover>
    </Row>
  );
}
