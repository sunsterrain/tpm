import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { Trans } from "@lingui/react";

import { ReviewRatings } from "./ReviewRatings.tsx";
import { customerReviews } from "./customerReviews.tsx";
import { TestimonialCard } from "./TestimonialCard.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.tsx";

function TestimonialsFadeFrame({
  shortened,
  ...props
}: Omit<ComponentProps<"div">, "shortened"> & { shortened: boolean }) {
  return (
    <div
      className={`relative z-10 ${
        shortened
          ? "max-h-[80rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]"
          : ""
      }`}
      {...props}
    />
  );
}

interface PricingTestimonialsProps {
  showAllTestimonials: boolean;
  setShowAllTestimonials: Dispatch<SetStateAction<boolean>>;
}

export function PricingTestimonials({
  showAllTestimonials,
  setShowAllTestimonials,
}: PricingTestimonialsProps) {
  return (
    <section className="mt-12 relative -mx-4 sm:-mx-6 overflow-hidden">
      <PricingLightBackground aria-hidden="true" />
      <PricingDarkBackground aria-hidden="true" />
      <div className="flex flex-col relative px-6 gap-8">
        <h2 className="text-center text-2xl font-semibold sm:text-3xl">
          <Trans id="Loved by 20,641+ happy customers " />
          <span className="inline-block">
            <Trans id="around the world" />
          </span>
        </h2>
        <ReviewRatings />
        <div className="mx-auto w-full min-w-0 flow-root">
          <TestimonialsFadeFrame shortened={!showAllTestimonials && customerReviews.length > 8}>
            <div className="columns-1 sm:columns-2 gap-4">
              {(showAllTestimonials ? customerReviews : customerReviews.slice(0, 10)).map(
                (testimonial, index) => (
                  <TestimonialCard testimonial={testimonial} key={index} />
                ),
              )}
            </div>
          </TestimonialsFadeFrame>
          {customerReviews.length > 8 ? (
            <div className="flex mt-4 relative z-10 justify-center">
              <ThemedButton
                data-element-id="pricing-testimonials-toggle-button"
                theme="transparent"
                className="!text-sm"
                aria-expanded={showAllTestimonials}
                onClick={() => setShowAllTestimonials((wasExpanded) => !wasExpanded)}
              >
                {showAllTestimonials ? <Trans id="Show less" /> : <Trans id="Show more reviews" />}
                <ArrowDownIcon
                  className={`w-4 h-4 transition-transform ${showAllTestimonials ? "rotate-180" : ""}`}
                />
              </ThemedButton>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function PricingLightBackground(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute inset-0 bg-[url('/assets/landing-page/hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:hidden"
      {...props}
    />
  );
}

function PricingDarkBackground(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute inset-0 bg-[url('/assets/marketing/dark-hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:block hidden"
      {...props}
    />
  );
}
