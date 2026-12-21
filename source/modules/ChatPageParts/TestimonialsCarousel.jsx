import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { testimonials, HandleAltView } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { TestimonialsItem } from "../components/layout/TestimonialsItem.jsx";
import { TestimonialsSourceLink } from "../components/links/TestimonialsSourceLink.jsx";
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
    <div className="mx-auto space-y-4">
      <div className="ms-auto text-slate-900 flex items-center justify-end gap-2">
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
      </div>
      <div className="min-h-[404px] sm:min-h-0 columns-1 sm:columns-2 lg:columns-3 gap-4">
        {testimonials
          .slice(count * count2, (count + 1) * count2)
          .map((item, index) => (
            <TestimonialsItem data-element-key={item.sourceLink} key={index}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative p-0.5 rounded-full border flex items-center justify-center aspect-square">
                    {item.author.avatar ? (
                      <div className="h-12 w-12 rounded-full block shrink-0">
                        <HandleAltView
                          handle={item.author.avatar}
                          alt={item.author.name}
                          className="block h-12 w-12 rounded-full bg-gray-50"
                        />
                      </div>
                    ) : (
                      <div className="bg-black h-12 w-12 rounded-full text-white font-semibold flex items-center justify-center aspect-square">
                        {item.author.name.slice(0, 2)}
                      </div>
                    )}
                    <TestimonialsSourceLink
                      href={item.sourceLink}
                      target="_blank"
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
                    </TestimonialsSourceLink>
                  </div>
                  <div>
                    <h3 className="font-medium text-base">
                      {item.author.name}
                    </h3>
                    <p className="text-slate-600 text-xs">
                      {item.author.username}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-slate-600">{item.quote}</div>
            </TestimonialsItem>
          ))}
      </div>
    </div>
  );
}
