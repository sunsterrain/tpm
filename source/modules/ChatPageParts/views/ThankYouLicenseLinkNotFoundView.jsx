import { Trans } from "@lingui/react";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
export function ThankYouLicenseLinkNotFoundView({ onClose }) {
  return (
    <div data-element-id="thank-you-license-link-not-found">
      <p className="my-2 text-center">
        <Trans id="OcnBBc" />
      </p>
      <p className="my-2 text-center text-slate-600 dark:text-slate-300">
        <Trans id="bHzG7L" />
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <ThemedButton
          data-element-id="thank-you-license-link-close-button"
          theme="light-slate"
          onClick={onClose}
        >
          <Trans id="yz7wBu" />
        </ThemedButton>
        <ThemedButton
          as="a"
          href="/license-manager"
          data-element-id="thank-you-license-manager-link"
        >
          <Trans id="PrITul" />
        </ThemedButton>
      </div>
    </div>
  );
}
