import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { testimonials, HandleAltView } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
export function TestimonialsCarousel() {
  let { _: e } = useLingui(),
    [t, s] = React.useState(0),
    [a, n] = React.useState(6),
    i = Math.ceil(testimonials.length / a);
  React.useEffect(() => {
    let e = () => {
      n(window.innerWidth <= 650 ? 1 : window.innerWidth <= 1024 ? 4 : 6);
    };
    e();
    window.addEventListener("resize", e);
    return () => window.removeEventListener("resize", e);
  }, []);
  return (
    <div className="mx-auto space-y-4">
      <div className="ms-auto text-slate-900 flex items-center justify-end gap-2">
        <button
          data-element-id="testimonials-previous-button"
          onClick={() => {
            s((e) => (e - 1 + i) % i);
          }}
          className={joinClassNames(
            "py-2 transition-all border-slate-200 border rounded-full",
            0 === t
              ? "px-2 opacity-50"
              : "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75",
          )}
          aria-label={e({
            id: "pRjlio",
          })}
          disabled={0 === t}
        >
          <ArrowRightIcon className="-rotate-180 h-6 w-6" />
        </button>
        <button
          data-element-id="testimonials-next-button"
          onClick={() => {
            s((e) => (e + 1) % i);
          }}
          className={joinClassNames(
            "py-2 transition-all border-slate-200 border rounded-full",
            t === i - 1
              ? "px-2 opacity-50"
              : "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75",
          )}
          aria-label={e({
            id: "AK0FOm",
          })}
          disabled={t === i - 1}
        >
          <ArrowRightIcon className="h-6 w-6" />
        </button>
      </div>
      <div className="min-h-[404px] sm:min-h-0 columns-1 sm:columns-2 lg:columns-3 gap-4">
        {testimonials.slice(t * a, (t + 1) * a).map((e, t) => (
          <div
            data-element-id="testimonials-item"
            data-element-key={e.sourceLink}
            className="text-start border border-slate-200 bg-white p-6 rounded-3xl shadow-sm mb-4 sm:mb-6 break-inside-avoid"
            key={t}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="relative p-0.5 rounded-full border flex items-center justify-center aspect-square">
                  {e.author.avatar ? (
                    <div className="h-12 w-12 rounded-full block shrink-0">
                      <HandleAltView
                        handle={e.author.avatar}
                        alt={e.author.name}
                        className="block h-12 w-12 rounded-full bg-gray-50"
                      />
                    </div>
                  ) : (
                    <div className="bg-black h-12 w-12 rounded-full text-white font-semibold flex items-center justify-center aspect-square">
                      {e.author.name.slice(0, 2)}
                    </div>
                  )}
                  <a
                    data-element-id="testimonials-source-link"
                    href={e.sourceLink}
                    target="_blank"
                    className="absolute -end-1 -bottom-1 w-fit bg-white border border-white p-0.5 flex items-center justify-center aspect-square rounded-full"
                  >
                    <SpriteImage
                      className="block w-3 h-3 rounded-full"
                      src={
                        "g2" === e.source
                          ? "/assets/landing-page/g2-logo.svg"
                          : "capterra" === e.source
                            ? "/assets/landing-page/capterra-small-logo.png"
                            : "setapp" === e.source
                              ? "/assets/landing-page/setapp-small-logo.svg"
                              : "producthunt" === e.source
                                ? "/assets/landing-page/product-hunt-small-logo.png"
                                : "trustpilot" === e.source
                                  ? "/assets/landing-page/trustpilot-logo.svg"
                                  : "twitter" === e.source
                                    ? "/assets/landing-page/twitter-logo.webp"
                                    : null
                      }
                    />
                  </a>
                </div>
                <div>
                  <h3 className="font-medium text-base">{e.author.name}</h3>
                  <p className="text-slate-600 text-xs">{e.author.username}</p>
                </div>
              </div>
            </div>
            <div className="text-slate-600">{e.quote}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
