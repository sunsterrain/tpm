import { type ComponentProps, type MouseEvent, type ReactNode, useState } from "react";

import { LandingFadeSlide } from "./ui/LandingFadeSlide.tsx";
import { LandingScreenshotInset } from "./ui/LandingScreenshotInset.tsx";
import { LandingFrostedBackdrop } from "./ui/LandingFrostedBackdrop.tsx";
import { LandingScreenshotFrame } from "./ui/LandingScreenshotFrame.tsx";

import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";

interface LandingFeatureTabsProps {
  title: ReactNode;
  items: { text: string; description: string; image: string }[];
  className?: string;
  showImageFirst?: boolean;
  ctaText: boolean | undefined;
  onBuyClick: (event: MouseEvent<any>) => void;
}

export function LandingFeatureTabs({
  title,
  items,
  className,
  showImageFirst = false,
  ctaText,
  onBuyClick,
}: LandingFeatureTabsProps) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <h2 className="mx-auto text-center text-5xl sm:text-6xl font-semibold">{title}</h2>
      <div className={`grid gap-8 w-full @[1000px]:grid-cols-2 grid-cols-1 ${className ?? ""}`}>
        <div className={`flex flex-col gap-y-2 ${showImageFirst ? "sm:order-2" : "sm:order-1"}`}>
          {items.map((item: any, index: number) => (
            <div className="relative group" key={index}>
              <details open={openIndex === index} className="group no-marker">
                <LandingFeatureTabSummary
                  data-element-id="landing-feature-tab"
                  data-element-key={item.id}
                  onClick={(event) => {
                    event.preventDefault();
                    setOpenIndex(index);
                  }}
                  selected={openIndex === index}
                >
                  {item.text}
                </LandingFeatureTabSummary>
                <FeatureTabDescription
                  className={`${openIndex === index ? "opacity-100" : "opacity-0"} ${openIndex === index ? "max-h-40" : "max-h-0"} ${openIndex === index ? "" : "overflow-hidden"}`}
                  selected={openIndex === index}
                >
                  {item.description}
                </FeatureTabDescription>
                <FeatureTabStage>
                  <LandingFadeSlide
                    className={`${openIndex === index ? "opacity-100" : "opacity-0"} ${!(openIndex === index) ? "pointer-events-none" : ""}`}
                  >
                    <LandingScreenshotInset>
                      <LandingFrostedBackdrop />
                      <LandingScreenshotFrame className="overflow-hidden shrink-0">
                        <img
                          loading="lazy"
                          decoding="async"
                          src={item.image}
                          alt={item.text}
                          className="w-full aspect-[1420/1080]"
                        />
                      </LandingScreenshotFrame>
                    </LandingScreenshotInset>
                  </LandingFadeSlide>
                </FeatureTabStage>
              </details>
              {openIndex !== index && (
                <div className="bottom-0 start-0 w-full absolute overflow-hidden h-[2px]">
                  <FeatureTabProgressFill />
                </div>
              )}
            </div>
          ))}
        </div>
        <div
          className={`w-full relative h-full hidden min-h-[300px] aspect-[1420/1080] @[1000px]:block ${showImageFirst ? "sm:order-1" : "sm:order-2"}`}
        >
          {items.map((item, index) => (
            <LandingFadeSlide
              className={`${openIndex === index ? "opacity-100" : "opacity-0"} ${!(openIndex === index) ? "pointer-events-none" : ""}`}
              key={index}
            >
              <LandingScreenshotInset>
                <LandingFrostedBackdrop />
                <LandingScreenshotFrame>
                  <img
                    loading="lazy"
                    decoding="async"
                    src={item.image}
                    alt={item.text}
                    className="w-full aspect-[1420/1080]"
                  />
                </LandingScreenshotFrame>
              </LandingScreenshotInset>
            </LandingFadeSlide>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center mx-auto w-full">
        <LandingBuyLicenseButton
          placement="feature-showcase"
          ctaText={ctaText}
          onClick={onBuyClick}
        />
      </div>
    </div>
  );
}

function LandingFeatureTabSummary({
  selected,
  ...props
}: Omit<ComponentProps<"summary">, "selected"> & { selected: boolean }) {
  return (
    <summary
      className={`text-xl text-start py-2 w-full transition-colors cursor-pointer list-none ${
        selected
          ? "font-semibold text-slate-900"
          : "font-medium text-slate-600 border-b border-slate-200"
      }`}
      {...props}
    />
  );
}

function FeatureTabDescription({
  selected,
  className,
  ...props
}: Omit<ComponentProps<"div">, "selected"> & { selected: boolean }) {
  return (
    <div
      className={`text-start pb-2 text-slate-600 transition-all duration-300 ${selected ? "border-b-2 border-slate-900" : ""} ${className ?? ""}`}
      {...props}
    />
  );
}

function FeatureTabStage(props: ComponentProps<"div">) {
  return (
    <div
      className="block w-full relative mx-auto my-4 h-full max-w-xl @[1000px]:hidden aspect-[1420/1080]"
      {...props}
    />
  );
}

function FeatureTabProgressFill(props: ComponentProps<"div">) {
  return (
    <div
      className="w-full h-full bg-slate-900 -translate-x-full group-hover:translate-x-0 rtl:translate-x-full transition-transform duration-300 ease-out"
      {...props}
    />
  );
}
