import { SidebarIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Trans } from "@lingui/react";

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
    <div className="flex flex-col gap-2">
      {authenticated ? (
        <div className="flex justify-between items-center gap-4 bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
          <p className="text-sm text-slate-700 dark:text-slate-200 flex items-center gap-1 flex-1">
            <SidebarIconButton className="w-4 h-4 shrink-0 text-green-600 dark:text-green-400" />
            <Trans id="You are connected." />
          </p>
          <ConfirmationButton
            data-element-id="plugins-oauth-disconnect-button"
            onConfirmed={onDisconnect}
            className="inline-flex items-center justify-center text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-semibold transition-colors text-sm px-4 whitespace-nowrap h-10"
          >
            <Trans id="Disconnect" />
          </ConfirmationButton>
        </div>
      ) : (
        <div className="flex justify-between items-center gap-4 bg-blue-50 dark:bg-blue-400/20 p-4 rounded-xl">
          <p className="flex-1 text-sm text-slate-700 dark:text-slate-200">
            <Trans id="You are not connected. Please authenticate to use this plugin." />
          </p>
          <ThemedButton
            data-element-id="plugins-oauth-authenticate-button"
            onClick={onAuthenticate}
            theme="slate"
            className="whitespace-nowrap"
          >
            <ArrowRightIcon className="w-5 h-5" />
            <Trans id="Authenticate now" />
          </ThemedButton>
        </div>
      )}
      {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
    </div>
  );
}
