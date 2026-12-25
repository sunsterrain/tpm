import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { testimonials } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";

import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";

import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";

import { TestimonialArrowButton } from "../components/buttons/TestimonialArrowButton.jsx";
import {
  FeaturedAuthorAvatar,
  FeaturedAuthorImage,
  FeaturedAuthorInitial,
  FeaturedAuthorRow,
  TestimonialColumns,
  TestimonialControls,
  TestimonialsItem,
  TestimonialsSourceLink,
} from "./TestimonialsCarouselElements.jsx";
export function TestimonialsCarousel() {
  const { _ } = useLingui();
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(6);
  const pageCount = Math.ceil(testimonials.length / pageSize);
  useEffect(() => {
    const handleResize = () => {
      setPageSize(
        window.innerWidth <= 650 ? 1 : window.innerWidth <= 1024 ? 4 : 6,
      );
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <Stack mx="auto" space="4">
      <TestimonialControls>
        <TestimonialArrowButton
          data-element-id="testimonials-previous-button"
          onClick={() => {
            setPageIndex(
              (previousCount) => (previousCount - 1 + pageCount) % pageCount,
            );
          }}
          className={
            pageIndex === 0
              ? "px-2 opacity-50"
              : "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75"
          }
          aria-label={_({
            id: "pRjlio" /* Previous testimonials */,
          })}
          disabled={pageIndex === 0}
        >
          <ArrowRightIcon className="-rotate-180 h-6 w-6" />
        </TestimonialArrowButton>
        <TestimonialArrowButton
          data-element-id="testimonials-next-button"
          onClick={() => {
            setPageIndex((previousCount) => (previousCount + 1) % pageCount);
          }}
          className={
            pageIndex === pageCount - 1
              ? "px-2 opacity-50"
              : "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75"
          }
          aria-label={_({
            id: "AK0FOm" /* Next testimonials */,
          })}
          disabled={pageIndex === pageCount - 1}
        >
          <ArrowRightIcon className="h-6 w-6" />
        </TestimonialArrowButton>
      </TestimonialControls>
      <TestimonialColumns>
        {testimonials
          .slice(pageIndex * pageSize, (pageIndex + 1) * pageSize)
          .map((testimonial, index) => (
            <TestimonialsItem
              data-element-id="testimonials-item"
              data-element-key={testimonial.sourceLink}
              key={index}
            >
              <SplitRow mb="4">
                <Row spaceX="3">
                  <FeaturedAuthorRow>
                    {testimonial.author.avatar ? (
                      <FeaturedAuthorAvatar>
                        <FeaturedAuthorImage
                          handle={testimonial.author.avatar}
                          alt={testimonial.author.name}
                        />
                      </FeaturedAuthorAvatar>
                    ) : (
                      <FeaturedAuthorInitial>
                        {testimonial.author.name.slice(0, 2)}
                      </FeaturedAuthorInitial>
                    )}
                    <TestimonialsSourceLink
                      data-element-id="testimonials-source-link"
                      href={testimonial.sourceLink}
                      target="_blank"
                    >
                      <SpriteImage
                        className="block w-3 h-3 rounded-full"
                        src={
                          testimonial.source === "g2"
                            ? "/assets/landing-page/g2-logo.svg"
                            : testimonial.source === "capterra"
                              ? "/assets/landing-page/capterra-small-logo.png"
                              : testimonial.source === "setapp"
                                ? "/assets/landing-page/setapp-small-logo.svg"
                                : testimonial.source === "producthunt"
                                  ? "/assets/landing-page/product-hunt-small-logo.png"
                                  : testimonial.source === "trustpilot"
                                    ? "/assets/landing-page/trustpilot-logo.svg"
                                    : testimonial.source === "twitter"
                                      ? "/assets/landing-page/twitter-logo.webp"
                                      : null
                        }
                      />
                    </TestimonialsSourceLink>
                  </FeaturedAuthorRow>
                  <div>
                    <Heading level={3} weight="medium" scale="base">
                      {testimonial.author.name}
                    </Heading>
                    <Paragraph tone="captionSlate" scale="xs">
                      {testimonial.author.username}
                    </Paragraph>
                  </div>
                </Row>
              </SplitRow>
              <div className="text-slate-600">{testimonial.quote}</div>
            </TestimonialsItem>
          ))}
      </TestimonialColumns>
    </Stack>
  );
}
