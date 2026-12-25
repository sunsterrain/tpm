import { testimonialBadgeSources } from "./testimonialBadgeSources.js";
import { StarRating } from "./StarRating.jsx";
import { testimonialSourceColorClasses } from "./testimonialSourceColorClasses.js";
import { testimonialSourceLogos } from "./testimonialSourceLogos.js";
import { TestimonialAvatar } from "./TestimonialAvatar.jsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import {
  TestimonialBox,
  TestimonialCardTestimonialAvatar,
  TestimonialRating,
} from "./TestimonialCardElements.jsx";

export function TestimonialCard({ testimonial, showSource = true }) {
  const isTestimonialBadgeSource = testimonialBadgeSources.includes(
    testimonial.source,
  );
  return (
    <TestimonialBox>
      <Row gap="2">
        <TestimonialCardTestimonialAvatar>
          <TestimonialAvatar
            handle={testimonial.author.handle}
            alt={testimonial.author.name}
            className="block h-full w-full"
          />
        </TestimonialCardTestimonialAvatar>
        <Stack minZero>
          <Paragraph truncate weight="semibold">
            {testimonial.author.name}
          </Paragraph>
          <Paragraph truncate tone="body" scale="xs">
            {testimonial.author.title}
          </Paragraph>
        </Stack>
        {showSource ? (
          <TestimonialRating>
            <StarRating
              size="h-3 w-3"
              rating={5}
              className={
                testimonialSourceColorClasses[testimonial.source] ||
                "text-amber-400"
              }
            />
            <InlineRow
              noShrink
              justify="center"
              className={joinClassNames(
                "h-3.5 w-3.5",
                isTestimonialBadgeSource
                  ? "bg-blue-950 rounded-full overflow-hidden"
                  : "",
              )}
            >
              <SpriteImage
                src={testimonialSourceLogos[testimonial.source] || ""}
                className="h-3.5 w-3.5"
                alt={testimonial.source}
              />
            </InlineRow>
          </TestimonialRating>
        ) : null}
      </Row>
      <Column gap="1.5" tone="label">
        {testimonial.body}
      </Column>
    </TestimonialBox>
  );
}
