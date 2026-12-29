import { type PopoverCardProps, PopoverCard } from "../../shared/ui/PopoverCard.tsx";

import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { Popover } from "@headlessui/react";
import { IconPopoverTrigger } from "../../shared/ui/buttons/IconPopoverTrigger.tsx";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.tsx";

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
  const { _: translate } = useLingui();
  return (
    <div className="flex items-center gap-2">
      <SidebarThemedIconButton
        data-element-id="mcp-connection-refresh-button"
        onClick={connect}
        disabled={isConnecting || disabled}
        icon={RefreshIcon}
        tooltipContent={translate("Refresh connection")}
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
              className="disabled:text-neutral-500 dark:disabled:text-neutral-400"
              disabled={disabled}
              aria-label={translate("More actions")}
            >
              <MoreVerticalIcon className="w-5 h-5" />
            </IconPopoverTrigger>
            <McpConnectionMoreMenu data-element-id="mcp-connection-more-menu" anchor="bottom end">
              <div className="px-1">
                <ConfirmationButton
                  data-element-id="mcp-connection-disconnect-button"
                  onConfirmed={() => {
                    disconnect();
                    close();
                  }}
                  disabled={isDisconnecting || disabled}
                  className={`flex items-center px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md gap-2 w-full text-sm text-start ${isDisconnecting || disabled ? "cursor-not-allowed" : ""} ${isDisconnecting || disabled ? "opacity-50" : ""}`}
                >
                  {isDisconnecting ? (
                    <>
                      <RefreshIcon className="w-4 h-4 animate-spin" />
                      <span>
                        <Trans id="Disconnecting..." />
                      </span>
                    </>
                  ) : (
                    <span>
                      <Trans id="Disconnect" />
                    </span>
                  )}
                </ConfirmationButton>
              </div>
            </McpConnectionMoreMenu>
          </>
        )}
      </Popover>
    </div>
  );
}

function McpConnectionMoreMenu(props: PopoverCardProps) {
  return (
    <PopoverCard
      className="border border-slate-200 dark:border-slate-700 rounded-lg py-1 mt-2 z-[60] shadow-lg bg-white dark:bg-slate-800 min-w-[180px]"
      {...props}
    />
  );
}
