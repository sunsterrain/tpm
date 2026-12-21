import { CopyIcon } from "../icons/CopyIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import * as React from "react";
import { Locale, AccountSection1, HeadlessuiReact5, ChatUtilitiesApi, AccountSection2, Translation, CloseIconApi, CopyIconApi, AccountSection3, AccountSection4 } from "../ChatPage.jsx";
export function ReferralDialog({
  show,
  referral,
  onSnooze,
  onDismissForever
}) {
  let n,
    i,
    r,
    [l, o] = (0, React.useState)(false),
    inputRef = (0, React.useRef)(null),
    {
      link: link2,
      friendsPurchased,
      totalGBEarned
    } = referral,
    x = (n = encodeURIComponent(Locale.f._({
      id: "H9aPbU"
    })), i = encodeURIComponent(link2), r = encodeURIComponent(Locale.f._({
      id: "CXegmm"
    })), {
      email: `mailto:?subject=${r}&body=${n}%20${i}`,
      x: `https://twitter.com/intent/tweet?text=${n}&url=${i}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${i}`
    }),
    p = async () => {
      try {
        await navigator.clipboard.writeText(link2), o(true), (0, AccountSection1.f)("referral-link-copied", {
          source: "modal"
        }), setTimeout(() => o(false), 2e3);
      } catch (error) {
        console.error("clipboard write failed", error), inputRef.current && inputRef.current.select();
      }
    },
    b = "inline-flex items-center justify-center gap-1.5 h-9 rounded-lg text-xs font-semibold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 active:bg-slate-200 dark:active:bg-white/15 transition-colors focus-visible:outline-blue-600";
  return <HeadlessuiReact5.I show={show}>
      {<div data-element-id={"referral-popup-dialog"} className={(0, ChatUtilitiesApi.joinClassNames)("transition duration-300", "fixed bottom-4 end-4 sm:bottom-6 sm:end-6", "bg-white dark:bg-zinc-900 text-slate-900 dark:text-white", "rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10", "z-[100] w-[calc(100vw-2rem)] max-w-md", "data-[closed]:opacity-0", "data-[enter]:data-[closed]:translate-y-[calc(100%+100px)]", "data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]")} role={"dialog"} aria-labelledby={"referral-tip-title"}>
          {<div className={"p-4 sm:p-5"}>
              {[<div className={"flex items-start gap-3"}>
                  {[<div className={"w-10 h-10 flex-shrink-0 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400"}>
                      {<AccountSection2.f width={"20px"} height={"20px"} />}
                    </div>, <div className={"flex-1 min-w-0"}>
                      {[<div className={"flex items-start justify-between gap-2"}>
                          {[<h3 id={"referral-tip-title"} className={"text-base font-bold tracking-tight text-slate-900 dark:text-white leading-tight"}>
                              {<Translation.O id={"LZs-zg"} />}
                            </h3>, <button data-element-id={"referral-popup-snooze-button"} type={"button"} onClick={onSnooze} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                id: "Dd7YLj"
              })} className={"-me-1 -mt-1 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors focus-visible:outline-blue-600"} aria-label={Locale.f._({
                id: "yz7wBu"
              })}>
                              {<CloseIcon className={"w-4 h-4"} />}
                            </button>]}
                        </div>, <p className={"mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300"}>
                          {<Translation.O id={"coArP_"} components={{
                0: <span className={"font-semibold text-slate-900 dark:text-white"} />
              }} />}
                        </p>]}
                    </div>]}
                </div>, <div className={"mt-4 relative"}>
                  {[<input data-element-id={"referral-popup-link-input"} ref={inputRef} type={"text"} readOnly={true} value={link2} onClick={e => e.target.select()} className={"bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white text-xs sm:text-sm ps-3 pe-20 focus:ring-blue-600 focus:ring-2 border-none rounded-lg h-10 w-full font-mono truncate"} />, <button data-element-id={"referral-popup-copy-link-button"} type={"button"} onClick={p} className={"absolute end-1 top-1 bottom-1 px-2.5 inline-flex items-center justify-center rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10 active:bg-slate-300 dark:active:bg-white/15 transition-colors focus-visible:outline-blue-600"}>
                      {[<CopyIcon className={"w-3.5 h-3.5"} />, <span className={"ms-1.5 text-xs font-semibold"}>
                          {l ? Locale.f._({
                id: "PiH3UR"
              }) : Locale.f._({
                id: "he3ygx"
              })}
                        </span>]}
                    </button>]}
                </div>, <div className={"mt-3 grid grid-cols-3 gap-2"}>
                  {[<button data-element-id={"referral-popup-share-email-button"} type={"button"} className={b} onClick={() => {
            (0, AccountSection1.f)("referral-link-shared", {
              channel: "email"
            }), window.open(x.email, "_blank", "noopener,noreferrer");
          }}>
                      {[<AccountSection3.f className={"w-3.5 h-3.5"} />, <span>{<Translation.O id={"O3oNi5"} />}</span>]}
                    </button>, <button data-element-id={"referral-popup-share-x-button"} type={"button"} className={b} onClick={() => {
            (0, AccountSection1.f)("referral-link-shared", {
              channel: "x"
            }), window.open(x.x, "_blank", "noopener,noreferrer");
          }}>
                      {[<AccountSection4.J className={"w-3.5 h-3.5"} />, <span>{<Translation.O id={"0gv-T2"} />}</span>]}
                    </button>, <button data-element-id={"referral-popup-share-linkedin-button"} type={"button"} className={b} onClick={() => {
            (0, AccountSection1.f)("referral-link-shared", {
              channel: "linkedin"
            }), window.open(x.linkedin, "_blank", "noopener,noreferrer");
          }}>
                      {[<AccountSection4.t className={"w-3.5 h-3.5"} />, <span>{<Translation.O id={"gggTBm"} />}</span>]}
                    </button>]}
                </div>, <div className={"mt-3 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs"}>
                  {[<div className={"text-slate-500 dark:text-slate-400"}>
                      {<Translation.O id={"_bZKOT"} values={{
              totalGBEarned,
              friendsPurchased
            }} components={{
              0: <span className={"font-semibold text-slate-700 dark:text-slate-200"} />,
              1: <span className={"font-semibold text-slate-700 dark:text-slate-200"} />
            }} />}
                    </div>, <button data-element-id={"referral-popup-dismiss-button"} type={"button"} onClick={onDismissForever} className={"text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-medium focus-visible:outline-blue-600 transition-colors"}>
                      {<Translation.O id={"VbN7mk"} />}
                    </button>]}
                </div>]}
            </div>}
        </div>}
    </HeadlessuiReact5.I>;
}
