import { type ComponentProps, type MouseEvent, useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { SaleCouponButton } from "./SaleCouponButton.tsx";
import { useActivePromotion } from "./useActivePromotion.ts";
import { Trans } from "@lingui/react";

type LandingSaleBannerProps = Omit<ComponentProps<"div">, "campaign"> & {
  campaign: Record<string, any> | null;
};

function LandingSaleBanner({ campaign, className, ...props }: LandingSaleBannerProps) {
  return (
    <div
      className={`text-center flex items-center justify-center gap-2 text-sm font-bold px-4 py-2.5 cursor-pointer ${campaign ? "bg-gradient-to-r from-pink-500 to-red-600" : "bg-red-700"} ${className ?? ""}`}
      {...props}
    />
  );
}

export const LandingSaleBannerButton = ({
  onClick,
}: {
  onClick: (event: MouseEvent<any>) => void;
}) => {
  const campaign = useActivePromotion();
  const { percentOff, endDate } = campaign || {};
  const [isOutOfView, setIsOutOfView] = useState(false);
  const divRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        setIsOutOfView(!entry.isIntersecting);
      },
      {
        threshold: [1],
      },
    );
    if (divRef.current) {
      intersectionObserver.observe(divRef.current);
    }
    return () => intersectionObserver.disconnect();
  }, []);
  return (
    <>
      <div className="w-full absolute pointer-events-none opacity-0 top-0 h-[1px]" ref={divRef} />
      <LandingSaleBanner
        data-element-id="landing-sale-banner-button"
        onClick={onClick}
        className={`sticky text-white z-[100] top-0 ${isOutOfView ? "" : "rounded-t-2xl"}`}
        campaign={campaign}
      >
        {campaign ? (
          <span className="whitespace-nowrap">
            <span aria-hidden="true">{"🎉 "}</span>
            <SaleCouponButton campaign={campaign} />
            {" ·"}{" "}
            <Trans
              id="{percentOff}% off Premium"
              values={{
                percentOff,
              }}
            />
            <span className="hidden font-semibold sm:inline text-white/90">
              {" "}
              <span aria-hidden="true">·</span>{" "}
              <Trans
                id="Ends {endDate}"
                values={{
                  endDate,
                }}
              />
            </span>
          </span>
        ) : (
          <span>
            <Trans
              id="<0>Limited lifetime deal </0><1> 50% OFF </1> <2>— This Week Only</2>"
              components={{
                0: <span />,
                1: <span className="text-white rounded-lg px-1 py-0.5 mx-1 bg-red-600/90" />,
                2: <span className="inline-block" />,
              }}
            />
          </span>
        )}
        <ArrowRightIcon className="w-4 h-4" />
      </LandingSaleBanner>
    </>
  );
};
