import "../ChatPage.jsx";
import { CouponCodeCopyButton } from "../marketing/SaleCouponButton.jsx";
import { SaleCouponButton } from "../marketing/SaleCouponButton.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { MobileOnlyText } from "../components/common/MobileOnlyText.jsx";
import { Box } from "../components/ui/Box.jsx";
export function PricingSaleHeadlinePanel({ campaign }) {
  const { percentOff, code, endDate, endDateShort } = campaign;
  return (
    <Box
      data-element-id="pricing-sale-headline-panel"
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
    >
      <Box
        dir="auto"
        textSize="xs"
        weight="bold"
        leading="6"
        nowrap
        className="min-[360px]:text-sm sm:text-lg"
      >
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
      </Box>
      <CenteredRow
        mt="1"
        gapX="1.5"
        nowrap
        textSize="xs"
        extraClassName="text-white/90 sm:text-sm"
      >
        <Text layout="inlineFlex" alignItems="center" gap="1.5" nowrap>
          <Text hidden from="smallInline">
            <Trans id="G5u0JQ" /* Use code */ />
          </Text>
          <Text hidden from="onlyPhone" className="min-[360px]:inline">
            <Trans id="n1gUug" /* Code */ />
          </Text>
          <CouponCodeCopyButton code={code} />
        </Text>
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
      </CenteredRow>
    </Box>
  );
}
