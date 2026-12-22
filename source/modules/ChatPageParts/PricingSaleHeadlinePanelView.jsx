import "../ChatPage.jsx";
import { CouponCodeCopyButton } from "../marketing/SaleCouponButton.jsx";
import { SaleCouponButton } from "../marketing/SaleCouponButton.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { MobileOnlyText } from "../components/common/MobileOnlyText.jsx";
export function PricingSaleHeadlinePanelView({ campaign }) {
  let { percentOff, code: code2, endDate, endDateShort } = campaign;
  return (
    <div
      data-element-id="pricing-sale-headline-panel"
      className="mx-auto mt-4 w-fit max-w-full rounded-2xl bg-gradient-to-r from-pink-500 to-red-600 px-3 py-2.5 text-center text-white sm:px-4 shadow-md shadow-red-500/20"
    >
      <div
        dir="auto"
        className="whitespace-nowrap text-xs font-bold leading-6 min-[360px]:text-sm sm:text-lg"
      >
        <Text hidden className="min-[360px]:inline" aria-hidden="true">
          {"🎉"}{" "}
        </Text>
        <SaleCouponButton campaign={campaign} />
        {" ·"}{" "}
        <Trans
          id="h6P_DK"
          values={{
            percentOff,
          }}
        />
      </div>
      <Stack
        mt="1"
        layout="row"
        align="center"
        justify="center"
        gapX="1.5"
        className="whitespace-nowrap"
        textSize="xs"
        extraClassName="text-white/90 sm:text-sm"
      >
        <Text layout="inlineFlex" className="items-center" gap="1.5" nowrap>
          <Text hidden className="sm:inline">
            <Trans id="G5u0JQ" />
          </Text>
          <span className="hidden min-[360px]:inline sm:hidden">
            <Trans id="n1gUug" />
          </span>
          <CouponCodeCopyButton code={code2} />
        </Text>
        <span aria-hidden="true">·</span>
        <Text nowrap>
          <Text hidden className="sm:inline">
            <Trans
              id="Q-niJN"
              values={{
                endDate,
              }}
            />
          </Text>
          <MobileOnlyText>
            <Trans
              id="Z2PtAw"
              values={{
                endDateShort,
              }}
            />
          </MobileOnlyText>
        </Text>
      </Stack>
    </div>
  );
}
