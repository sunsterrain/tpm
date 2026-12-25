import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { testimonials, HandleAltView } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
export function TestimonialsCarousel() {
  const { _ } = useLingui();
  const [count, setCount] = useState(0);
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
      <Row tone="slateStrong" ms="auto" justify="end" gap="2">
        <Button
          data-element-id="testimonials-previous-button"
          onClick={() => {
            setCount(
              (previousCount) => (previousCount - 1 + pageCount) % pageCount,
            );
          }}
          rounded="full"
          transition="all"
          border
          padding="y2"
          line="slateLight"
          className={
            count === 0
              ? "px-2 opacity-50"
              : "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75"
          }
          aria-label={_({
            id: "pRjlio" /* Previous testimonials */,
          })}
          disabled={count === 0}
        >
          <ArrowRightIcon className="-rotate-180 h-6 w-6" />
        </Button>
        <Button
          data-element-id="testimonials-next-button"
          onClick={() => {
            setCount((previousCount) => (previousCount + 1) % pageCount);
          }}
          rounded="full"
          transition="all"
          border
          padding="y2"
          line="slateLight"
          className={
            count === pageCount - 1
              ? "px-2 opacity-50"
              : "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75"
          }
          aria-label={_({
            id: "AK0FOm" /* Next testimonials */,
          })}
          disabled={count === pageCount - 1}
        >
          <ArrowRightIcon className="h-6 w-6" />
        </Button>
      </Row>
      <div className="min-h-[404px] sm:min-h-0 columns-1 sm:columns-2 lg:columns-3 gap-4">
        {testimonials
          .slice(count * pageSize, (count + 1) * pageSize)
          .map((testimonial, index) => (
            <Stack
              data-element-id="testimonials-item"
              data-element-key={testimonial.sourceLink}
              padding="6"
              rounded="3xl"
              textAlign="start"
              mb="4"
              mbSm="6"
              bordered
              line="slateLight"
              fill="white"
              shadow="sm"
              className="break-inside-avoid"
              key={index}
            >
              <SplitRow mb="4">
                <Row spaceX="3">
                  <CenteredRow
                    position="relative"
                    padding="0.5"
                    rounded="full"
                    bordered
                    squareAspect
                  >
                    {testimonial.author.avatar ? (
                      <Stack box="12" layout="block" noShrink rounded="full">
                        <HandleAltView
                          handle={testimonial.author.avatar}
                          alt={testimonial.author.name}
                          className="block h-12 w-12 rounded-full bg-gray-50"
                        />
                      </Stack>
                    ) : (
                      <CenteredRow
                        box="12"
                        fill="black"
                        rounded="full"
                        extraClassName="text-white"
                        weight="semibold"
                        squareAspect
                      >
                        {testimonial.author.name.slice(0, 2)}
                      </CenteredRow>
                    )}
                    <Anchor
                      data-element-id="testimonials-source-link"
                      href={testimonial.sourceLink}
                      target="_blank"
                      layout="row"
                      rounded="full"
                      padding="0.5"
                      position="absolute"
                      fill="white"
                      border
                      w="fit"
                      justify="center"
                      squareAspect
                      className="-end-1 -bottom-1 border-white"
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
                    </Anchor>
                  </CenteredRow>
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
            </Stack>
          ))}
      </div>
    </Stack>
  );
}
