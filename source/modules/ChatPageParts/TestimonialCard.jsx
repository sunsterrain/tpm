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
import { Box } from "../components/ui/Box.jsx";
export function TestimonialCard({ testimonial, showSource = true }) {
  const isTestimonialBadgeSource = testimonialBadgeSources.includes(
    testimonial.source,
  );
  return (
    <Box
      space="4"
      padding="4"
      rounded="2xl"
      mb="4"
      bordered
      cursor="default"
      fill="white"
      shadow="sm"
      className="break-inside-avoid border-slate-900/10 dark:bg-black dark:border-white/15"
    >
      <Row gap="2">
        <Box
          box="7"
          noShrink
          rounded="full"
          overflow="hidden"
          fill="slateMist"
          className="dark:bg-slate-800"
        >
          <HandleAltView
            handle={testimonial.author.handle}
            alt={testimonial.author.name}
            className="block h-full w-full"
          />
        </Box>
        <Stack minZero>
          <Paragraph truncate weight="semibold">
            {testimonial.author.name}
          </Paragraph>
          <Paragraph truncate tone="body" scale="xs">
            {testimonial.author.title}
          </Paragraph>
        </Stack>
        {showSource ? (
          <Column ms="auto" className="fade-in" noShrink align="end" gap="1.5">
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
          </Column>
        ) : null}
      </Row>
      <Column gap="1.5" tone="label">
        {testimonial.body}
      </Column>
    </Box>
  );
}
