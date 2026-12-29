import { GiftIcon } from "../../shared/icons/GiftIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ReferralGiftTile } from "./AccountElements.tsx";
import { ReferralOfferHeading } from "./AccountElements.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Text } from "../../shared/ui/Text.tsx";

export function ReferralOfferCard() {
  return (
    <Row align="start" gap="4" mb="6">
      <ReferralGiftTile>
        <GiftIcon width="24px" height="24px" />
      </ReferralGiftTile>
      <Stack grow>
        <ReferralOfferHeading>
          <Trans id="LZs-zg" /* Earn 0.5 GB for every friend. */ />
        </ReferralOfferHeading>
        <Paragraph mt="1" scale="sm" tone="bodyLight">
          <Trans
            id="MKp0K0"
            /* Share your invite link. When a friend buys a TypingMind license, both of you unlock <0>0.5... */ components={{
              0: <Text weight="semibold" tone="strong" />,
            }}
          />
        </Paragraph>
      </Stack>
    </Row>
  );
}
