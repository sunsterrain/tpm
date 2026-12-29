import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";

import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";

interface LicenseActionButtonsProps {
  showsSavedKey: boolean;
  canUpgrade: boolean;
  manageURL: string;
  onBuyOrUpgrade: () => void;
}

/** Buttons to buy or upgrade a license and to manage it in the license manager. */
export function LicenseActionButtons({
  showsSavedKey,
  canUpgrade,
  manageURL,
  onBuyOrUpgrade,
}: LicenseActionButtonsProps) {
  return (
    <WrappingRow mt="4" gap="2">
      {showsSavedKey ? (
        <ThemedButton
          data-element-id="settings-license-buy-button"
          theme="slate"
          size="compact"
          nowrap
          grow="equal"
          onClick={() => {
            onBuyOrUpgrade?.();
          }}
        >
          <span>
            {canUpgrade ? (
              <Trans id="BPeRNf" /* Upgrade license */ />
            ) : (
              <Trans id="FfwaxB" /* Buy another license */ />
            )}
          </span>
        </ThemedButton>
      ) : null}
      <ThemedButton
        as="a"
        data-element-id="settings-license-manage-link"
        theme="light-slate"
        size="compact"
        nowrap
        grow="equal"
        target="_blank"
        rel="noopener noreferrer"
        href={manageURL}
      >
        <span>
          <Trans id="Lmb4Pc" /* Manage license */ />
        </span>
      </ThemedButton>
    </WrappingRow>
  );
}
