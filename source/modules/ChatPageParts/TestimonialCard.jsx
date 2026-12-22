import {
  testimonialBadgeSources,
  HandleAltView,
  StarRating,
  testimonialSourceColorClasses,
  testimonialSourceLogos,
} from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
export function TestimonialCard({ testimonial, showSource = true }) {
  const isTestimonialBadgeSource = testimonialBadgeSources.includes(
    testimonial.source,
  );
  return (
    <div className="cursor-default break-inside-avoid mb-4 space-y-4 p-4 rounded-2xl bg-white shadow-sm border border-slate-900/10 dark:bg-black dark:border-white/15">
      <Row gap="2">
        <div className="w-7 h-7 shrink-0 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <HandleAltView
            handle={testimonial.author.handle}
            alt={testimonial.author.name}
            className="block h-full w-full"
          />
        </div>
        <Stack minZero>
          <Paragraph truncate weight="semibold">
            {testimonial.author.name}
          </Paragraph>
          <Paragraph truncate tone="body" scale="xs">
            {testimonial.author.title}
          </Paragraph>
        </Stack>
        {showSource ? (
          <Column className="fade-in ms-auto" noShrink align="end" gap="1.5">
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
              className={joinClassNames(
                "justify-center h-3.5 w-3.5",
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
          </Column>
        ) : null}
      </Row>
      <Column gap="1.5" className="text-slate-700 dark:text-slate-300">
        {testimonial.body}
      </Column>
    </div>
  );
}
