import {
  testimonialBadgeSources,
  HandleAltView,
  RatingView,
  testimonialSourceColorClasses,
  testimonialSourceLogos,
} from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function TestimonialShowSourceView({ testimonial, showSource = true }) {
  let value = testimonialBadgeSources.includes(testimonial.source);
  return (
    <div className="cursor-default break-inside-avoid mb-4 space-y-4 p-4 rounded-2xl bg-white shadow-sm border border-slate-900/10 dark:bg-black dark:border-white/15">
      <Stack layout="row" align="center" gap="2">
        <div className="w-7 h-7 shrink-0 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <HandleAltView
            handle={testimonial.author.handle}
            alt={testimonial.author.name}
            className="block h-full w-full"
          />
        </div>
        <Stack minZero>
          <Text as="p" truncate weight="semibold">
            {testimonial.author.name}
          </Text>
          <Text as="p" truncate tone="body" scale="xs">
            {testimonial.author.title}
          </Text>
        </Stack>
        {showSource ? (
          <Stack
            className="fade-in ms-auto"
            layout="column"
            noShrink
            align="end"
            gap="1.5"
          >
            <RatingView
              size="h-3 w-3"
              rating={5}
              className={
                testimonialSourceColorClasses[testimonial.source] ||
                "text-amber-400"
              }
            />
            <Text
              layout="row"
              noShrink
              className={joinClassNames(
                "justify-center h-3.5 w-3.5",
                value ? "bg-blue-950 rounded-full overflow-hidden" : "",
              )}
            >
              <SpriteImage
                src={testimonialSourceLogos[testimonial.source] || ""}
                className="h-3.5 w-3.5"
                alt={testimonial.source}
              />
            </Text>
          </Stack>
        ) : null}
      </Stack>
      <Stack
        layout="column"
        gap="1.5"
        className="text-slate-700 dark:text-slate-300"
      >
        {testimonial.body}
      </Stack>
    </div>
  );
}
