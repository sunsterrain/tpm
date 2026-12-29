import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { MouseEvent } from "react";

function CloseRow(props: StackProps) {
  return <WrappingRow mt="4" align="center" justify="center" gap="2" {...props} />;
}

export function ThankYouLicenseNotFound({
  onClose,
}: {
  onClose: (event: MouseEvent<any>) => void;
}) {
  return (
    <div data-element-id="thank-you-license-link-not-found">
      <Paragraph my="2" layout="center">
        <Trans id="OcnBBc" /* We can't show your license key on this page. */ />
      </Paragraph>
      <Paragraph my="2" layout="center" tone="bodyLight">
        <Trans
          id="bHzG7L" /* Find it in the email we sent when you bought your license, or in the License Manager. */
        />
      </Paragraph>
      <CloseRow>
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
      </CloseRow>
    </div>
  );
}
