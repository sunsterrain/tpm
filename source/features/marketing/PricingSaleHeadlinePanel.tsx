import { CouponCodeCopyButton, SaleCouponButton } from "./SaleCouponButton.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { MobileOnlyText } from "../../shared/ui/common/MobileOnlyText.tsx";
import {
  OffPremiumCard,
  PricingSaleHeadlinePanelFrame,
  UseCodeRow,
  UseCodeText,
} from "./PricingSaleHeadlinePanelElements.tsx";

interface PricingSaleHeadlinePanelProps {
  campaign: { percentOff: any; code: any; endDate: any; endDateShort: any };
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
