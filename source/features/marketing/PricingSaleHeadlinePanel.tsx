import type { ComponentProps } from "react";
import { CouponCodeCopyButton, SaleCouponButton } from "./SaleCouponButton.tsx";
import { Trans } from "@lingui/react";

import { MobileOnlyText } from "../../shared/ui/common/MobileOnlyText.tsx";

function PricingSaleHeadlinePanelFrame(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-2xl text-center mt-4 mx-auto px-3 py-2.5 sm:px-4 w-fit text-white shadow-md max-w-full bg-gradient-to-r from-pink-500 to-red-600 shadow-red-500/20"
      {...props}
    />
  );
}

interface PricingSaleHeadlinePanelProps {
  campaign: { percentOff: any; code: string; endDate: any; endDateShort: any };
}

export function PricingSaleHeadlinePanel({ campaign }: PricingSaleHeadlinePanelProps) {
  const { percentOff, code, endDate, endDateShort } = campaign;
  return (
    <PricingSaleHeadlinePanelFrame data-element-id="pricing-sale-headline-panel">
      <div
        className="text-xs font-bold leading-6 whitespace-nowrap min-[360px]:text-sm sm:text-lg"
        dir="auto"
      >
        <span className="hidden min-[360px]:inline" aria-hidden="true">
          {"🎉"}{" "}
        </span>
        <SaleCouponButton campaign={campaign} />
        {" ·"}{" "}
        <Trans
          id="{percentOff}% off Premium"
          values={{
            percentOff,
          }}
        />
      </div>
      <div className="flex items-center justify-center mt-1 gap-x-1.5 whitespace-nowrap text-xs text-white/90 sm:text-sm">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span className="hidden sm:inline">
            <Trans id="Use code" />
          </span>
          <span className="hidden sm:hidden min-[360px]:inline">
            <Trans id="Code (coupon)" />
          </span>
          <CouponCodeCopyButton code={code} />
        </span>
        <span aria-hidden="true">·</span>
        <span className="whitespace-nowrap">
          <span className="hidden sm:inline">
            <Trans
              id="Ends {endDate}"
              values={{
                endDate,
              }}
            />
          </span>
          <MobileOnlyText>
            <Trans
              id="Ends {endDateShort}"
              values={{
                endDateShort,
              }}
            />
          </MobileOnlyText>
        </span>
      </div>
    </PricingSaleHeadlinePanelFrame>
  );
}
