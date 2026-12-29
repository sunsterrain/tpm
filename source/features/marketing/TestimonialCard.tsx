import type { ComponentProps } from "react";

import { testimonialBadgeSources } from "./testimonialBadgeSources.ts";
import { StarRating } from "./StarRating.tsx";
import { testimonialSourceColorClasses } from "./testimonialSourceColorClasses.ts";
import { testimonialSourceLogos } from "./testimonialSourceLogos.ts";
import { TestimonialAvatar } from "./TestimonialAvatar.tsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";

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
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 shrink-0 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <TestimonialAvatar
            handle={testimonial!.author.handle}
            alt={testimonial!.author.name}
            className="block h-full w-full"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold">{testimonial!.author.name}</p>
          <p className="truncate text-slate-600 dark:text-slate-400 text-xs">
            {testimonial!.author.title}
          </p>
        </div>
        {showSource ? (
          <div className="flex flex-col ms-auto fade-in shrink-0 items-end gap-1.5">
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
          </div>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5 text-slate-700 dark:text-slate-300">
        {testimonial!.body}
      </div>
    </TestimonialBox>
  );
}

function TestimonialBox(props: ComponentProps<"div">) {
  return (
    <div
      className="space-y-4 p-4 rounded-2xl mb-4 border cursor-default bg-white shadow-sm break-inside-avoid border-slate-900/10 dark:bg-black dark:border-white/15"
      {...props}
    />
  );
}

function TestimonialSourceBadge({
  onBlue,
  ...props
}: Omit<ComponentProps<"span">, "onBlue"> & { onBlue: boolean }) {
  return (
    <span
      className={`flex items-center shrink-0 justify-center w-3.5 h-3.5 ${onBlue ? "bg-blue-950 rounded-full overflow-hidden" : ""}`}
      {...props}
    />
  );
}
