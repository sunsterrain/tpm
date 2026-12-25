import { GiftIcon } from "../../shared/icons/GiftIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ReferralGiftTile } from "./AccountElements.jsx";
import { ReferralOfferHeading } from "./AccountElements.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Text } from "../../shared/ui/Text.jsx";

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
