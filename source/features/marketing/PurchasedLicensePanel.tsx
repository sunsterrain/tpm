import type { LicensePayload } from "../../shared/types"; import { Text } from "../../shared/ui/Text.tsx";
import {
  UpgradeToPremiumSection,
  PricingChangeLicenseKeyButton,
} from "./LicensePricingElements.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Trans } from "@lingui/react";
import { Box } from "../../shared/ui/Box.tsx";
import { capitalize } from "../chat/conversation/messageText.ts";
import { UpgradeLicenseButton } from "../account/UpgradeLicenseButton.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface PurchasedLicensePanelProps {
  isPaidLicensePlan: boolean;
  licenseKey: string;
  onChangeLicenseKey: MouseEventHandler<HTMLButtonElement>;
  licensePayload: LicensePayload | null | undefined;
  setIsBuyingAnother: Dispatch<SetStateAction<boolean>>;
  initializeCheckout: () => void;
}

export function PurchasedLicensePanel({
  isPaidLicensePlan,
  licenseKey,
  onChangeLicenseKey,
  licensePayload,
  setIsBuyingAnother,
  initializeCheckout,
}: PurchasedLicensePanelProps) {
  return (
    <UpgradeToPremiumSection as="section">
      <Stack space="2" textSize="sm" textAlign="center">
        <Heading scale="xl3" textSizeSm="4xl" weight="semibold">
          {isPaidLicensePlan ? (
            <Trans id="XZFk-E" /* Upgrade to Premium */ />
          ) : (
            <Trans id="ivQI97" /* Thank you for your purchase */ />
          )}
        </Heading>
        <Box tone="bodyLight" spaceX="1">
          <Trans
            id="WQv9_K"
            /* Your license key is: <0>***{0}</0> */ values={{
              0: licenseKey.slice(-4),
            }}
            components={{
              0: <code />,
            }}
          />
          <PricingChangeLicenseKeyButton
            data-element-id="pricing-change-license-key-button"
            onClick={onChangeLicenseKey}
          >
            (<Trans id="o-XJ9D" /* Change */ />)
          </PricingChangeLicenseKeyButton>
        </Box>
      </Stack>
      {licensePayload ? (
        <Stack space="4">
          <div>
            <Trans
              id="2LLYJB"
              /* You are on the <0>{0}</0> plan */ values={{
                0: capitalize(licensePayload?.payload?.plan || "?"),
              }}
              components={{
                0: <Text as="b" tone="positive" />,
              }}
            />
          </div>
          {isPaidLicensePlan ? (
            <UpgradeLicenseButton
              // @ts-expect-error passed by the site, not used by the button
              licensePayload={licensePayload}
            />
          ) : null}
        </Stack>
      ) : null}
      <ThemedButton
        data-element-id="buy-another-license-button"
        theme={isPaidLicensePlan ? "slate" : "blue"}
        onClick={() => {
          setIsBuyingAnother(true);
          setTimeout(() => {
            initializeCheckout();
          }, 500);
        }}
        text="sm"
      >
        <Trans id="FfwaxB" /* Buy another license */ />
        <ArrowRightIcon size="4" />
      </ThemedButton>
    </UpgradeToPremiumSection>
  );
}
