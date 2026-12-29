import { TestimonialSourceBadge } from "./TestimonialCardElements.tsx";
import { testimonialBadgeSources } from "./testimonialBadgeSources.ts";
import { StarRating } from "./StarRating.tsx";
import { testimonialSourceColorClasses } from "./testimonialSourceColorClasses.ts";
import { testimonialSourceLogos } from "./testimonialSourceLogos.ts";
import { TestimonialAvatar } from "./TestimonialAvatar.tsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import {
  TestimonialBox,
  TestimonialCardTestimonialAvatar,
  TestimonialRating,
} from "./TestimonialCardElements.tsx";

export function TestimonialCard({
  testimonial,
  showSource = true,
}: {
  testimonial: any;
  showSource?: boolean;
}) {
  const isTestimonialBadgeSource = testimonialBadgeSources.includes(testimonial!.source);
  return (
    <TestimonialBox>
      <Row gap="2">
        <TestimonialCardTestimonialAvatar>
          <TestimonialAvatar
            handle={testimonial!.author.handle}
            alt={testimonial!.author.name}
            className="block h-full w-full"
          />
        </TestimonialCardTestimonialAvatar>
        <Stack minZero>
          <Paragraph truncate weight="semibold">
            {testimonial!.author.name}
          </Paragraph>
          <Paragraph truncate tone="body" scale="xs">
            {testimonial!.author.title}
          </Paragraph>
        </Stack>
        {showSource ? (
          <TestimonialRating>
            <StarRating
              size="h-3 w-3"
              rating={5}
              className={testimonialSourceColorClasses[testimonial!.source] || "text-amber-400"}
            />
            <TestimonialSourceBadge onBlue={isTestimonialBadgeSource}>
              <SpriteImage
                src={testimonialSourceLogos[testimonial!.source] || ""}
                className="h-3.5 w-3.5"
                alt={testimonial!.source}
              />
            </TestimonialSourceBadge>
          </TestimonialRating>
        ) : null}
      </Row>
      <Column gap="1.5" tone="label">
        {testimonial!.body}
      </Column>
    </TestimonialBox>
  );
}
