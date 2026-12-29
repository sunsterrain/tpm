import { type ComponentProps, useEffect, useState } from "react";

import { TestimonialAvatar } from "./TestimonialAvatar.tsx";

import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { testimonials } from "./testimonials.tsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";
import { useLingui } from "@lingui/react";

import { TestimonialArrowButton } from "./ui/TestimonialArrowButton.tsx";

function getTestimonialSourceLogo(testimonial: Record<string, any>) {
  if (testimonial.source === "g2") return "/assets/landing-page/g2-logo.svg";
  if (testimonial.source === "capterra") return "/assets/landing-page/capterra-small-logo.png";
  if (testimonial.source === "setapp") return "/assets/landing-page/setapp-small-logo.svg";
  if (testimonial.source === "producthunt")
    return "/assets/landing-page/product-hunt-small-logo.png";
  if (testimonial.source === "trustpilot") return "/assets/landing-page/trustpilot-logo.svg";
  if (testimonial.source === "twitter") return "/assets/landing-page/twitter-logo.webp";
  return null;
}

function getPageSize(windowWidth: number) {
  if (windowWidth <= 650) return 1;
  if (windowWidth <= 1024) return 4;
  return 6;
}

export function TestimonialsCarousel() {
  const { _: translate } = useLingui();
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(6);
  const pageCount = Math.ceil(testimonials.length / pageSize);
  useEffect(() => {
    const handleResize = () => {
      setPageSize(getPageSize(window.innerWidth));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div className="mx-auto space-y-4">
      <div className="flex items-center text-slate-900 ms-auto justify-end gap-2">
        <TestimonialArrowButton
          data-element-id="testimonials-previous-button"
          onClick={() => {
            setPageIndex((previousCount) => (previousCount - 1 + pageCount) % pageCount);
          }}
          atEnd={pageIndex === 0}
          aria-label={translate("Previous testimonials")}
          disabled={pageIndex === 0}
        >
          <ArrowRightIcon className="w-6 h-6 -rotate-180" />
        </TestimonialArrowButton>
        <TestimonialArrowButton
          data-element-id="testimonials-next-button"
          onClick={() => {
            setPageIndex((previousCount) => (previousCount + 1) % pageCount);
          }}
          atEnd={pageIndex === pageCount - 1}
          aria-label={translate("Next testimonials")}
          disabled={pageIndex === pageCount - 1}
        >
          <ArrowRightIcon className="w-6 h-6" />
        </TestimonialArrowButton>
      </div>
      <div className="min-h-[404px] sm:min-h-0 columns-1 sm:columns-2 lg:columns-3 gap-4">
        {testimonials
          .slice(pageIndex * pageSize, (pageIndex + 1) * pageSize)
          .map((testimonial, index) => (
            <TestimonialsItem
              data-element-id="testimonials-item"
              data-element-key={testimonial.sourceLink}
              key={index}
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center relative p-0.5 rounded-full border aspect-square">
                    {testimonial.author.avatar ? (
                      <div className="h-12 w-12 block shrink-0 rounded-full">
                        <TestimonialAvatar
                          className="block h-12 w-12 rounded-full bg-gray-50"
                          handle={testimonial.author.avatar}
                          alt={testimonial.author.name}
                        />
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-12 w-12 bg-black rounded-full text-white font-semibold aspect-square">
                        {testimonial.author.name.slice(0, 2)}
                      </div>
                    )}
                    <TestimonialsSourceLink
                      data-element-id="testimonials-source-link"
                      href={testimonial.sourceLink}
                      target="_blank"
                    >
                      <SpriteImage
                        className="block w-3 h-3 rounded-full"
                        src={getTestimonialSourceLogo(testimonial)}
                      />
                    </TestimonialsSourceLink>
                  </div>
                  <div>
                    <h3 className="font-medium text-base">{testimonial.author.name}</h3>
                    <p className="text-slate-600 text-xs">{testimonial.author.username}</p>
                  </div>
                </div>
              </div>
              <div className="text-slate-600">{testimonial.quote}</div>
            </TestimonialsItem>
          ))}
      </div>
    </div>
  );
}

function TestimonialsItem(props: ComponentProps<"div">) {
  return (
    <div
      className="p-6 rounded-3xl text-start mb-4 sm:mb-6 border border-slate-200 bg-white shadow-sm break-inside-avoid"
      {...props}
    />
  );
}

function TestimonialsSourceLink(props: ComponentProps<"a">) {
  return (
    <a
      className="flex items-center rounded-full p-0.5 absolute bg-white border w-fit justify-center aspect-square -end-1 -bottom-1 border-white"
      {...props}
    />
  );
}
