import { CouponCodeCopyButton, SaleCouponButton } from "./SaleCouponButton.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { MobileOnlyText } from "../../shared/ui/common/MobileOnlyText.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function PricingSaleHeadlinePanelFrame(props: StackProps) {
  return (
    <Box
      rounded="2xl"
      textAlign="center"
      mt="4"
      mx="auto"
      px="3"
      py="2.5"
      pxSm="4"
      fitWidth
      tone="white"
      shadow="md"
      maxWidth="full"
      className="bg-gradient-to-r from-pink-500 to-red-600 shadow-red-500/20"
      {...props}
    />
  );
}

function OffPremiumCard(props: StackProps) {
  return (
    <Box
      textSize="xs"
      weight="bold"
      leading="6"
      nowrap
      className="min-[360px]:text-sm sm:text-lg"
      {...props}
    />
  );
}

function UseCodeRow(props: StackProps) {
  return (
    <CenteredRow
      mt="1"
      gapX="1.5"
      nowrap
      textSize="xs"
      extraClassName="text-white/90 sm:text-sm"
      {...props}
    />
  );
}

function UseCodeText(props: TextProps) {
  return <Text layout="inlineFlex" alignItems="center" gap="1.5" nowrap {...props} />;
}

interface PricingSaleHeadlinePanelProps {
  campaign: { percentOff: any; code: string; endDate: any; endDateShort: any };
}

export function PricingSaleHeadlinePanel({ campaign }: PricingSaleHeadlinePanelProps) {
  const { percentOff, code, endDate, endDateShort } = campaign;
  return (
    <PricingSaleHeadlinePanelFrame data-element-id="pricing-sale-headline-panel">
      <OffPremiumCard dir="auto">
        <Text hidden className="min-[360px]:inline" aria-hidden="true">
          {"🎉"}{" "}
        </Text>
        <SaleCouponButton campaign={campaign} />
        {" ·"}{" "}
        <Trans
          id="h6P_DK"
          /* {percentOff}% off Premium */ values={{
            percentOff,
          }}
        />
      </OffPremiumCard>
      <UseCodeRow>
        <UseCodeText>
          <Text hidden from="smallInline">
            <Trans id="G5u0JQ" /* Use code */ />
          </Text>
          <Text hidden from="onlyPhone" className="min-[360px]:inline">
            <Trans id="n1gUug" /* Code */ />
          </Text>
          <CouponCodeCopyButton code={code} />
        </UseCodeText>
        <span aria-hidden="true">·</span>
        <Text nowrap>
          <Text hidden from="smallInline">
            <Trans
              id="Q-niJN"
              /* Ends {endDate} */ values={{
                endDate,
              }}
            />
          </Text>
          <MobileOnlyText>
            <Trans
              id="Z2PtAw"
              /* Ends {endDateShort} */ values={{
                endDateShort,
              }}
            />
          </MobileOnlyText>
        </Text>
      </UseCodeRow>
    </PricingSaleHeadlinePanelFrame>
  );
}
