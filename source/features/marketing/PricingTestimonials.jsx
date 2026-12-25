import {
  HappyCustomersSection,
  PricingLightBackground,
  PricingDarkBackground,
  ShowLessSection,
  ShowLessRow,
} from "./LicensePricingElements.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { ReviewRatings } from "./ReviewRatings.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { customerReviews } from "./customerReviews.jsx";
import { TestimonialCard } from "./TestimonialCard.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.jsx";

export function PricingTestimonials({ showAllTestimonials, setShowAllTestimonials }) {
  return (
    <HappyCustomersSection as="section">
      <PricingLightBackground aria-hidden="true" />
      <PricingDarkBackground aria-hidden="true" />
      <Column position="relative" px="6" gap="8">
        <DialogHeading scale="xl2" className="sm:text-3xl">
          <Trans id="fq0Gc0" /* Loved by 20,641+ happy customers */ />
          <Text inlineBlock>
            <Trans id="jkbHit" /* around the world */ />
          </Text>
        </DialogHeading>
        <ReviewRatings />
        <ShowLessSection>
          <div
            className={joinClassNames(
              !showAllTestimonials && customerReviews.length > 8
                ? "max-h-[80rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]"
                : "",
              "relative z-10",
            )}
          >
            <div className="columns-1 sm:columns-2 gap-4">
              {(showAllTestimonials ? customerReviews : customerReviews.slice(0, 10)).map(
                (testimonial, index) => (
                  <TestimonialCard testimonial={testimonial} key={index} />
                ),
              )}
            </div>
          </div>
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
                  className={joinClassNames(
                    showAllTestimonials ? "rotate-180" : "",
                    "w-4 h-4 transition-transform",
                  )}
                />
              </ThemedButton>
            </ShowLessRow>
          ) : null}
        </ShowLessSection>
      </Column>
    </HappyCustomersSection>
  );
}
