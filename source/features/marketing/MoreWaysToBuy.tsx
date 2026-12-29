import { Stack } from "../../shared/ui/Stack.tsx";
import {
  MoreWaysToBuyHeading,
  BulkLicenseGrid,
  BulkLicenseHeading,
  SharedLicenseNote,
  WrappingRowBox,
  LicenseDiscountRow,
  LicenseDiscountText,
  OriginalPriceText,
  PricingBulkLicenseBuyButton,
  PricingCountdown,
  ForTeamsColumn,
  ForTeamsHeading,
  ExploreTeamsSection,
} from "./LicensePricingElements.tsx";
import { Trans } from "@lingui/react";
import { Column } from "../../shared/ui/Column.tsx";
import { ApiKeyIcon } from "../providers/ApiKeyIcon.tsx";
import { StrongText } from "./ui/StrongText.tsx";
import { discountPercentage } from "./discountPercentage.ts";
import { licensePrice } from "./licensePrice.ts";
import { Text } from "../../shared/ui/Text.tsx";
import { PriceStrikeLine } from "./ui/PriceStrikeLine.tsx";
import SharedEnvironment from "../../services/api/SharedEnvironment.ts";
import { UserGroupIcon } from "../../shared/icons/UserGroupIcon.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

interface MoreWaysToBuyProps {
  handleRememberPageLocale: (plan: {
    name: string;
    id: string;
    paddlePriceID: string | undefined;
  }) => void;
  localizeHref: (text: string) => any;
}

export function MoreWaysToBuy({ handleRememberPageLocale, localizeHref }: MoreWaysToBuyProps) {
  return (
    <Stack as="section" mt="24" space="8">
      <MoreWaysToBuyHeading>
        <Trans id="ZR-NTl" /* More ways to buy */ />
      </MoreWaysToBuyHeading>
      <Column gap="4">
        <BulkLicenseGrid
          gap={{
            sm: 4,
          }}
        >
          <Box spaceSm="2" display="contents" displaySm="block">
            <Column gap="2">
              <ApiKeyIcon size="5" tone="green-600 | green-400" />
              <BulkLicenseHeading>
                <Trans id="HttmMg" /* Bulk license */ />
              </BulkLicenseHeading>
            </Column>
            <SharedLicenseNote>
              <Trans
                id="9IfllE"
                /* A shared License Key for up to <0>10 users</0> on 50 different devices. Comes with <1>Prem... */ components={{
                  0: <StrongText />,
                  1: <StrongText />,
                  2: <StrongText />,
                }}
              />
            </SharedLicenseNote>
          </Box>
          <WrappingRowBox>
            <LicenseDiscountRow>
              <LicenseDiscountText>
                -{discountPercentage(licensePrice)}
                {"% "}
                <Trans id="Bdtwnw" /* off */ />
              </LicenseDiscountText>
              <Text scale="xl3" weight="bold">
                ${licensePrice.price}
              </Text>
              <OriginalPriceText>
                ${licensePrice.originalPrice}
                <PriceStrikeLine />
              </OriginalPriceText>
            </LicenseDiscountRow>
            <PricingBulkLicenseBuyButton
              data-element-id="pricing-bulk-license-buy-button"
              theme="blue"
              fullWidth
              onClick={() => {
                handleRememberPageLocale({
                  name: "Bulk License",
                  id: "bulk_license",
                  paddlePriceID: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_BULK_PRICE_ID,
                });
              }}
            >
              <Trans id="HK09MK" /* Buy Bulk license */ />
            </PricingBulkLicenseBuyButton>
            <PricingCountdown />
          </WrappingRowBox>
        </BulkLicenseGrid>
        <ForTeamsColumn>
          <Stack space="2">
            <UserGroupIcon size="5" tone="blue-600 | blue-400" />
            <ForTeamsHeading>
              {"TypingMind "}
              <Trans id="Ank_43" /* for Teams */ />
            </ForTeamsHeading>
            <Box tone="bodyLight" textSize="sm">
              <Trans
                id="Ix4ZTb"
                /* A custom branded <0>private AI workspace</0> for your company, with all TypingMind feature... */ components={{
                  0: <StrongText />,
                  1: <StrongText />,
                }}
              />
            </Box>
          </Stack>
          <ExploreTeamsSection>
            <ThemedButton
              data-element-id="pricing-custom-link"
              as="a"
              theme="slate"
              fullWidth
              href={localizeHref("https://custom.typingmind.com")}
              target="_blank"
            >
              <Trans id="DMAOgZ" /* Explore Teams */ />
            </ThemedButton>
          </ExploreTeamsSection>
        </ForTeamsColumn>
      </Column>
    </Stack>
  );
}
