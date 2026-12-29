import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";

import type { MouseEvent } from "react";

interface LicenseKeyActivationProps {
  recoverLink: string;
  isActivating: boolean;
  canActivate: boolean;
  onActivate: (event: MouseEvent<any>) => void;
  onBuyOrUpgrade: () => void;
}

/** Links to buy or recover a key and the Activate button, below the license key field. */
export function LicenseKeyActivation({
  recoverLink,
  isActivating,
  canActivate,
  onActivate,
  onBuyOrUpgrade,
}: LicenseKeyActivationProps) {
  return (
    <>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        <Trans
          id="Don't have one? <0>Buy a license key</0>"
          components={{
            0: (
              <TextLinkButton
                data-element-id="settings-license-buy-inline-button"
                onClick={() => {
                  onBuyOrUpgrade?.();
                }}
              />
            ),
          }}
        />
      </p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        <Trans id="Lost your license key?" />{" "}
        <a
          data-element-id="settings-license-recover-link"
          className="text-blue-600 dark:text-blue-400 text-sm font-semibold hover:underline disabled:text-neutral-400 disabled:no-underline"
          href={recoverLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Trans id="Recover license key" />
        </a>
      </p>
      <div className="flex mt-6 justify-center">
        <ThemedButton
          icon={
            isActivating ? (
              <LoadingSpinner className="w-4 h-4" />
            ) : (
              <CheckIcon className="w-4 h-4" />
            )
          }
          data-element-id="settings-license-activate-button"
          size="compact"
          disabled={isActivating || !canActivate}
          onClick={onActivate}
        >
          <Trans id="Activate license" />
        </ThemedButton>
      </div>
    </>
  );
}
