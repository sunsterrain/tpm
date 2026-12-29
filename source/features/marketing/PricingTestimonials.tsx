import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import {
  HappyCustomersSection,
  PricingLightBackground,
  PricingDarkBackground,
  ShowLessSection,
  ShowLessRow,
} from "./LicensePricingElements.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { ReviewRatings } from "./ReviewRatings.tsx";
import { customerReviews } from "./customerReviews.tsx";
import { TestimonialCard } from "./TestimonialCard.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

function TestimonialsFadeFrame({
  shortened,
  ...props
}: Omit<StackProps, "shortened"> & { shortened: boolean }) {
  return (
    <Box
      position="relative"
      layer="10"
      className={
        shortened
          ? "max-h-[80rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]"
          : ""
      }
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
    <HappyCustomersSection as="section">
      <PricingLightBackground aria-hidden="true" />
      <PricingDarkBackground aria-hidden="true" />
      <Column position="relative" px="6" gap="8">
        <DialogHeading scale="xl2" textSizeSm="3xl">
          <Trans id="fq0Gc0" /* Loved by 20,641+ happy customers */ />
          <Text inlineBlock>
            <Trans id="jkbHit" /* around the world */ />
          </Text>
        </DialogHeading>
        <ReviewRatings />
        <ShowLessSection>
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
            <ShowLessRow>
              <ThemedButton
                data-element-id="pricing-testimonials-toggle-button"
                theme="transparent"
                text="sm"
                aria-expanded={showAllTestimonials}
                onClick={() => setShowAllTestimonials((wasExpanded) => !wasExpanded)}
              >
                {showAllTestimonials ? (
                  <Trans id="6lGV3K" /* Show less */ />
                ) : (
                  <Trans id="EBL9TK" /* Show more reviews */ />
                )}
                <ArrowDownIcon
                  size="4"
                  transition="transform"
                  turn={showAllTestimonials ? "180" : undefined}
                />
              </ThemedButton>
            </ShowLessRow>
          ) : null}
        </ShowLessSection>
      </Column>
    </HappyCustomersSection>
  );
}
