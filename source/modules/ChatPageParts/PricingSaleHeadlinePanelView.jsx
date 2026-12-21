import "../ChatPage.jsx";
import { CouponCodeCopyButton } from "../marketing/SaleCouponButton.jsx";
import { SaleCouponButton } from "../marketing/SaleCouponButton.jsx";
import { Trans } from "@lingui/react";
import { PricingSaleHeadlinePanel } from "../components/layout/PricingSaleHeadlinePanel.jsx";
import { DesktopOnlyText, MobileOnlyText } from "../components/text/Text.jsx";
export function PricingSaleHeadlinePanelView({ campaign }) {
  let { percentOff, code: code2, endDate, endDateShort } = campaign;
  return (
    <PricingSaleHeadlinePanel>
      <div
        dir="auto"
        className="whitespace-nowrap text-xs font-bold leading-6 min-[360px]:text-sm sm:text-lg"
      >
        <span className="hidden min-[360px]:inline" aria-hidden="true">
          {"🎉"}{" "}
        </span>
        <SaleCouponButton campaign={campaign} />
        {" ·"}{" "}
        <Trans
          id="h6P_DK"
          values={{
            percentOff,
          }}
        />
      </div>
      <div className="mt-1 flex items-center justify-center gap-x-1.5 whitespace-nowrap text-xs text-white/90 sm:text-sm">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <DesktopOnlyText>
            <Trans id="G5u0JQ" />
          </DesktopOnlyText>
          <span className="hidden min-[360px]:inline sm:hidden">
            <Trans id="n1gUug" />
          </span>
          <CouponCodeCopyButton code={code2} />
        </span>
        <span aria-hidden="true">·</span>
        <span className="whitespace-nowrap">
          <DesktopOnlyText>
            <Trans
              id="Q-niJN"
              values={{
                endDate,
              }}
            />
          </DesktopOnlyText>
          <MobileOnlyText>
            <Trans
              id="Z2PtAw"
              values={{
                endDateShort,
              }}
            />
          </MobileOnlyText>
        </span>
      </div>
    </PricingSaleHeadlinePanel>
  );
}
