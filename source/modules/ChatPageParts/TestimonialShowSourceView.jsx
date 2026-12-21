import {
  testimonialBadgeSources,
  HandleAltView,
  RatingView,
  testimonialSourceColorClasses,
  testimonialSourceLogos,
} from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Row2 } from "../components/layout/Row.jsx";
export function TestimonialShowSourceView({ testimonial, showSource = true }) {
  let value = testimonialBadgeSources.includes(testimonial.source);
  return (
    <div className="cursor-default break-inside-avoid mb-4 space-y-4 p-4 rounded-2xl bg-white shadow-sm border border-slate-900/10 dark:bg-black dark:border-white/15">
      <Row2>
        <div className="w-7 h-7 shrink-0 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <HandleAltView
            handle={testimonial.author.handle}
            alt={testimonial.author.name}
            className="block h-full w-full"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold">{testimonial.author.name}</p>
          <p className="truncate text-slate-600 dark:text-slate-400 text-xs">
            {testimonial.author.title}
          </p>
        </div>
        {showSource ? (
          <div className="fade-in ms-auto flex flex-col shrink-0 items-end gap-1.5">
            <RatingView
              size="h-3 w-3"
              rating={5}
              className={
                testimonialSourceColorClasses[testimonial.source] ||
                "text-amber-400"
              }
            />
            <span
              className={joinClassNames(
                value ? "bg-blue-950 rounded-full overflow-hidden" : "",
                "flex items-center justify-center h-3.5 w-3.5 shrink-0",
              )}
            >
              <SpriteImage
                src={testimonialSourceLogos[testimonial.source] || ""}
                className="h-3.5 w-3.5"
                alt={testimonial.source}
              />
            </span>
          </div>
        ) : null}
      </Row2>
      <div className="flex flex-col gap-1.5 text-slate-700 dark:text-slate-300">
        {testimonial.body}
      </div>
    </div>
  );
}
