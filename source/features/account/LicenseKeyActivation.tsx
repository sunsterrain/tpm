import { Text } from "../../shared/ui/Text.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";

import { Row } from "../../shared/ui/Row.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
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
      <Paragraph mt="4" scale="sm" tone="body">
        <Trans
          id="OQp4Du"
          /* Don't have one? <0>Buy a license key</0> */ components={{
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
      </Paragraph>
      <Paragraph mt="1" scale="sm" tone="body">
        <Trans id="4TQrIR" /* Lost your license key? */ />{" "}
        <Text
          as="a"
          data-element-id="settings-license-recover-link"
          tone="link"
          scale="sm"
          weight="semibold"
          underlineOnHover
          disabledTone="neutral-400"
          disabledDecoration="no-underline"
          href={recoverLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Trans id="XiyT-i" /* Recover license key */ />
        </Text>
      </Paragraph>
      <Row mt="6" justify="center" align="none">
        <ThemedButton
          icon={isActivating ? <LoadingSpinner className="w-4 h-4" /> : <CheckIcon size="4" />}
          data-element-id="settings-license-activate-button"
          size="compact"
          disabled={isActivating || !canActivate}
          onClick={onActivate}
        >
          <Trans id="FeBqGm" /* Activate license */ />
        </ThemedButton>
      </Row>
    </>
  );
}
