import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { testimonials, HandleAltView } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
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
        <Button
          data-element-id="testimonials-previous-button"
          onClick={() => {
            setCount((previousCount) => (previousCount - 1 + value) % value);
          }}
          rounded="full"
          transition="all"
          border
          className={joinClassNames(
            "py-2 border-slate-200",
            count === 0
              ? "px-2 opacity-50"
              : "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75",
          )}
          aria-label={_({
            id: "pRjlio",
          })}
          disabled={count === 0}
        >
          <ArrowRightIcon className="-rotate-180 h-6 w-6" />
        </Button>
        <Button
          data-element-id="testimonials-next-button"
          onClick={() => {
            setCount((previousCount) => (previousCount + 1) % value);
          }}
          rounded="full"
          transition="all"
          border
          className={joinClassNames(
            "py-2 border-slate-200",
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
        </Button>
      </Stack>
      <div className="min-h-[404px] sm:min-h-0 columns-1 sm:columns-2 lg:columns-3 gap-4">
        {testimonials
          .slice(count * count2, (count + 1) * count2)
          .map((item, index) => (
            <Stack
              data-element-id="testimonials-item"
              data-element-key={item.sourceLink}
              padding="6"
              rounded="3xl"
              textAlign="start"
              mb="4"
              mbSm="6"
              bordered
              className="border-slate-200 bg-white shadow-sm break-inside-avoid"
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
                          item.source === "g2"
                            ? "/assets/landing-page/g2-logo.svg"
                            : item.source === "capterra"
                              ? "/assets/landing-page/capterra-small-logo.png"
                              : item.source === "setapp"
                                ? "/assets/landing-page/setapp-small-logo.svg"
                                : item.source === "producthunt"
                                  ? "/assets/landing-page/product-hunt-small-logo.png"
                                  : item.source === "trustpilot"
                                    ? "/assets/landing-page/trustpilot-logo.svg"
                                    : item.source === "twitter"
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
            </Stack>
          ))}
      </div>
    </Stack>
  );
}
