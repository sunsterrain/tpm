import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import type { MouseEvent } from "react";

export function ThankYouLicenseNotFound({
  onClose,
}: {
  onClose: (event: MouseEvent<any>) => void;
}) {
  return (
    <div data-element-id="thank-you-license-link-not-found">
      <p className="my-2 text-center">
        <Trans id="We can't show your license key on this page." />
      </p>
      <p className="my-2 text-center text-slate-600 dark:text-slate-300">
        <Trans id="Find it in the email we sent when you bought your license, or in the License Manager." />
      </p>
      <div className="flex flex-wrap mt-4 items-center justify-center gap-2">
        <ThemedButton
          data-element-id="thank-you-license-link-close-button"
          theme="light-slate"
          onClick={onClose}
        >
          <Trans id="Close" />
        </ThemedButton>
        <ThemedButton
          as="a"
          href="/license-manager"
          data-element-id="thank-you-license-manager-link"
        >
          <Trans id="Open License Manager" />
        </ThemedButton>
      </div>
    </div>
  );
}
