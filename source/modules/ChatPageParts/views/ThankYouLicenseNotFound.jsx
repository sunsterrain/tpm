import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
export function ThankYouLicenseNotFound({ onClose }) {
  return (
    <div data-element-id="thank-you-license-link-not-found">
      <Paragraph my="2" layout="center">
        <Trans id="OcnBBc" /* We can't show your license key on this page. */ />
      </Paragraph>
      <Paragraph
        my="2"
        layout="center"
        className="text-slate-600 dark:text-slate-300"
      >
        <Trans
          id="bHzG7L" /* Find it in the email we sent when you bought your license, or in the License Manager. */
        />
      </Paragraph>
      <WrappingRow mt="4" align="center" justify="center" gap="2">
        <ThemedButton
          data-element-id="thank-you-license-link-close-button"
          theme="light-slate"
          onClick={onClose}
        >
          <Trans id="yz7wBu" /* Close */ />
        </ThemedButton>
        <ThemedButton
          as="a"
          href="/license-manager"
          data-element-id="thank-you-license-manager-link"
        >
          <Trans id="PrITul" /* Open License Manager */ />
        </ThemedButton>
      </WrappingRow>
    </div>
  );
}
