import { Text } from "../../shared/ui/Text.jsx";
import {
  UpgradeToPremiumSection,
  PricingChangeLicenseKeyButton,
} from "./LicensePricingElements.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import { Box } from "../../shared/ui/Box.jsx";
import { capitalize } from "../chat/conversation/messageText.ts";
import { UpgradeLicenseButton } from "../account/UpgradeLicenseButton.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";

export function PurchasedLicensePanel({
  isPaidLicensePlan,
  licenseKey,
  onChangeLicenseKey,
  licensePayload,
  setIsBuyingAnother,
  initializeCheckout,
}) {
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
          {isPaidLicensePlan ? <UpgradeLicenseButton licensePayload={licensePayload} /> : null}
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
