import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { testimonials, HandleAltView } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function TestimonialsCarousel() {
  let { _: _ } = useLingui(),
    [count, setCount] = React.useState(0),
    [count2, setCount2] = React.useState(6),
    value = Math.ceil(testimonials.length / count2);
  React.useEffect(() => {
    let handleResize = () => {
      setCount2(
        window.innerWidth <= 650 ? 1 : window.innerWidth <= 1024 ? 4 : 6,
      );
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <Stack mx="auto" space="4">
      <Stack
        className="ms-auto text-slate-900"
        layout="row"
        align="center"
        justify="end"
        gap="2"
      >
        <button
          data-element-id="testimonials-previous-button"
          onClick={() => {
            setCount((previousCount) => (previousCount - 1 + value) % value);
          }}
          className={joinClassNames(
            "py-2 transition-all border-slate-200 border rounded-full",
            0 === count
              ? "px-2 opacity-50"
              : "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75",
          )}
          aria-label={_({
            id: "pRjlio",
          })}
          disabled={0 === count}
        >
          <ArrowRightIcon className="-rotate-180 h-6 w-6" />
        </button>
        <button
          data-element-id="testimonials-next-button"
          onClick={() => {
            setCount((previousCount) => (previousCount + 1) % value);
          }}
          className={joinClassNames(
            "py-2 transition-all border-slate-200 border rounded-full",
            count === value - 1
              ? "px-2 opacity-50"
              : "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75",
          )}
          aria-label={_({
            id: "AK0FOm",
          })}
          disabled={count === value - 1}
        >
          <ArrowRightIcon className="h-6 w-6" />
        </button>
      </Stack>
      <div className="min-h-[404px] sm:min-h-0 columns-1 sm:columns-2 lg:columns-3 gap-4">
        {testimonials
          .slice(count * count2, (count + 1) * count2)
          .map((item, index) => (
            <div
              data-element-id="testimonials-item"
              data-element-key={item.sourceLink}
              className="text-start border border-slate-200 bg-white p-6 rounded-3xl shadow-sm mb-4 sm:mb-6 break-inside-avoid"
              key={index}
            >
              <Stack layout="row" align="center" justify="between" mb="4">
                <Stack layout="row" align="center" spaceX="3">
                  <Stack
                    position="relative"
                    padding="0.5"
                    rounded="full"
                    bordered
                    layout="row"
                    align="center"
                    justify="center"
                    squareAspect
                  >
                    {item.author.avatar ? (
                      <div className="h-12 w-12 rounded-full block shrink-0">
                        <HandleAltView
                          handle={item.author.avatar}
                          alt={item.author.name}
                          className="block h-12 w-12 rounded-full bg-gray-50"
                        />
                      </div>
                    ) : (
                      <Stack
                        className="bg-black h-12 w-12"
                        rounded="full"
                        extraClassName="text-white"
                        weight="semibold"
                        layout="row"
                        align="center"
                        justify="center"
                        squareAspect
                      >
                        {item.author.name.slice(0, 2)}
                      </Stack>
                    )}
                    <a
                      data-element-id="testimonials-source-link"
                      href={item.sourceLink}
                      target="_blank"
                      className="absolute -end-1 -bottom-1 w-fit bg-white border border-white p-0.5 flex items-center justify-center aspect-square rounded-full"
                    >
                      <SpriteImage
                        className="block w-3 h-3 rounded-full"
                        src={
                          "g2" === item.source
                            ? "/assets/landing-page/g2-logo.svg"
                            : "capterra" === item.source
                              ? "/assets/landing-page/capterra-small-logo.png"
                              : "setapp" === item.source
                                ? "/assets/landing-page/setapp-small-logo.svg"
                                : "producthunt" === item.source
                                  ? "/assets/landing-page/product-hunt-small-logo.png"
                                  : "trustpilot" === item.source
                                    ? "/assets/landing-page/trustpilot-logo.svg"
                                    : "twitter" === item.source
                                      ? "/assets/landing-page/twitter-logo.webp"
                                      : null
                        }
                      />
                    </a>
                  </Stack>
                  <div>
                    <Text as="h3" weight="medium" scale="base">
                      {item.author.name}
                    </Text>
                    <Text as="p" className="text-slate-600" scale="xs">
                      {item.author.username}
                    </Text>
                  </div>
                </Stack>
              </Stack>
              <div className="text-slate-600">{item.quote}</div>
            </div>
          ))}
      </div>
    </Stack>
  );
}
