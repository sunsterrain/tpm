import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";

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
    <div className="flex flex-wrap mt-4 gap-2">
      {showsSavedKey ? (
        <ThemedButton
          data-element-id="settings-license-buy-button"
          theme="slate"
          size="compact"
          className="whitespace-nowrap flex-1"
          onClick={() => {
            onBuyOrUpgrade?.();
          }}
        >
          <span>
            {canUpgrade ? <Trans id="Upgrade license" /> : <Trans id="Buy another license" />}
          </span>
        </ThemedButton>
      ) : null}
      <ThemedButton
        as="a"
        data-element-id="settings-license-manage-link"
        theme="light-slate"
        size="compact"
        className="whitespace-nowrap flex-1"
        target="_blank"
        rel="noopener noreferrer"
        href={manageURL}
      >
        <span>
          <Trans id="Manage license" />
        </span>
      </ThemedButton>
    </div>
  );
}
