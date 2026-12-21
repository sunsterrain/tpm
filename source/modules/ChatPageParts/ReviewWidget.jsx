import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { ChatRuntimeContextApi, useReviewMetrics, ServerHostConfigContextApi, MountEffectHookApi, ChatUtilitiesApi, HeadlessuiReact5, Translation, AccountSection1, ReactIconsMediumPackApi, WidthHeightView36 } from "../ChatPage.jsx";
import * as React from "react";
export const ReviewWidget = ({
  requestShowTip
}) => {
  let t = (0, ChatRuntimeContextApi.s)(),
    [reviewMetrics, setReviewMetrics] = useReviewMetrics({}),
    [n, i] = (0, React.useState)(null),
    [r, l] = (0, React.useState)(false),
    [o, d] = (0, React.useState)(false),
    [c, u] = (0, React.useState)(false),
    m = (0, ServerHostConfigContextApi.H)(),
    x = m.managed && !m.allowUserAPIKey;
  return ((0, MountEffectHook)(() => {
    let abortController = new AbortController();
    return (async () => {
      if (t?.lastVerifiedToken && !x && (e => {
        if (e.reviewLinkCreatedCount >= 10) return false;
        let t = e.snoozedAt && new Date(e.snoozedAt).getTime(),
          s = e.lastReviewLinkCreatedAt && new Date(e.lastReviewLinkCreatedAt).getTime();
        if (t && t > s) {
          if (Date.now() < t + 6048e5) return false;
        } else if (s && Date.now() - s < 2592e6) return false;
        return true;
      })(reviewMetrics) && !((await (0, ChatUtilitiesApi.mt)()) < 10)) try {
        let {
          reviewLink,
          lastReviewLinkCreatedAt,
          reviewLinkCreatedCount
        } = (await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/request-review-link", {
          headers: {
            "Content-Type": "application/json",
            "x-license-token": t.lastVerifiedToken || ""
          },
          method: "POST",
          signal: abortController.signal,
          body: JSON.stringify({
            snoozedAt: reviewMetrics?.snoozedAt
          })
        }).then(e => e.json())) || {};
        if (lastReviewLinkCreatedAt && setReviewMetrics(e => ({
          ...e,
          snoozedAt: null,
          lastReviewLinkCreatedAt
        })), reviewLinkCreatedCount && setReviewMetrics(e => ({
          ...e,
          snoozedAt: null,
          reviewLinkCreatedCount
        })), !reviewLink || requestShowTip && !requestShowTip("TIP_REVIEW_APP")) return;
        i(reviewLink);
      } catch (error) {
        "AbortError" === error.name ? console.log("Fetch aborted") : console.error("Error fetching review link: ", error);
      }
    })(), () => {
      abortController.abort();
    };
  }), !t?.lastVerifiedToken || x) ? null : <HeadlessuiReact5.I show={!!n}>
        {<div data-element-id={"review-widget-panel"} className={(0, ChatUtilitiesApi.joinClassNames)(!r && n && "!duration-0 opacity-0 pointer-events-none", "transition duration-300 fixed bottom-0 end-0 z-[100] max-w-full p-4 sm:p-0 sm:pb-6 sm:pe-6", o ? "w-[550px]" : "w-[400px]", "data-[closed]:opacity-0", "data-[enter]:data-[closed]:translate-y-[calc(100%+100px)]", "data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]")}>
            {<div className={"shadow-xl rounded-xl bg-[#4380FF] p-4 text-white relative"}>
                {[<div className={"flex items-center justify-between"}>
                    {[o ? <h3 className={"text-lg w-full text-center"}>
                          {<Translation.O id={"I5kQvS"} />}
                        </h3> : <div className={"flex items-center"}>
                          {[<img src={"/assets/testimonials/tonydinh.png"} width={40} height={40} className={"rounded-full"} />, <div className={"ms-2"}>
                              {[<div className={"text-sm font-medium"}>
                                  {"Tony Dinh"}
                                </div>, <div className={"text-xs text-gray-100"}>
                                  {<Translation.O id={"7A7bWo"} />}
                                </div>]}
                            </div>]}
                        </div>, <button data-element-id={"review-widget-close-button"} onClick={() => {
            i(null), o || c || (0, AccountSection1.f)("close-review-widget");
          }} className={(0, ChatUtilitiesApi.joinClassNames)(o && "absolute end-4", "text-white p-1 rounded-full hover:bg-white hover:text-black duration-200")}>
                        {<ReactIconsMediumPackApi.q size={20} />}
                      </button>]}
                  </div>, <div className={"flex justify-center"}>
                    {<div className={"border-t border-gray-300 w-1/4 my-4 opacity-50"} />}
                  </div>, <div className={(0, ChatUtilitiesApi.joinClassNames)("overflow-hidden rounded-lg", !o && "w-[1px] h-[1px] opacity-0")}>
                    {[<iframe src={n} width={"100%"} height={400} className={"h-[950px] max-h-[calc(100vh-200px)]"} onLoad={() => {
            l(true);
          }} />, o && <div className={"flex justify-center mt-2"}>
                          {<button data-element-id={"review-widget-snooze-button"} onClick={async () => {
              setReviewMetrics(e => ({
                ...e,
                snoozedAt: new Date().toISOString()
              })), i(null), (0, AccountSection1.f)("snooze-review-widget");
            }} type={"button"} className={"p-2 text-white/80 hover:text-white flex items-center gap-1"}>
                              {[<WidthHeightView36 />, <span>{<Translation.O id={"y_AqEB"} />}</span>]}
                            </button>}
                        </div>]}
                  </div>, o || c ? null : <div className={"text-center"}>
                      {[<p className={"text-sm opacity-75"}>
                          {<Translation.O id={"kIKiOK"} />}
                        </p>, <h3 className={"mt-1 text-lg font-medium"}>
                          {<Translation.O id={"N3Bw7K"} />}
                        </h3>, <div className={"flex justify-center gap-4 mt-4"}>
                          {[<div className={"flex flex-col items-center gap-1"}>
                              {[<button data-element-id={"review-widget-good-experience-button"} onClick={() => {
                d(true), (0, AccountSection1.f)("good-experience-feedback");
              }} className={"bg-white/25 hover:bg-white hover:text-black rounded-md flex items-center justify-center w-12 h-12 duration-300"}>
                                  {<ReactIconsMediumPackApi.N size={32} />}
                                </button>, <span className={"text-sm"}>
                                  {<Translation.O id={"OEEQKT"} />}
                                </span>]}
                            </div>, <div className={"flex flex-col items-center gap-1"}>
                              {[<button data-element-id={"review-widget-bad-experience-button"} onClick={() => {
                u(true), (0, AccountSection1.f)("bad-experience-feedback");
              }} className={"bg-white/25 hover:bg-white hover:text-black rounded-md flex items-center justify-center w-12 h-12 duration-300"}>
                                  {<ReactIconsMediumPackApi.y size={32} />}
                                </button>, <span className={"text-sm"}>
                                  {<Translation.O id={"-f5Tkb"} />}
                                </span>]}
                            </div>]}
                        </div>]}
                    </div>, c ? <div className={"text-center flex flex-col items-center"}>
                      {[<h3 className={"text-lg font-medium"}>
                          {<Translation.O id={"n8BVEC"} />}
                        </h3>, <p className={"mt-1 text-sm opacity-75"}>
                          {<Translation.O id={"J59eBU"} />}
                        </p>, <a data-element-id={"review-widget-ideas-link"} onClick={() => {
            i(null);
          }} href={"https://typingmind.com/ideas"} target={"_blank"} className={"mt-4 sm:justify-normal justify-center sm:w-fit w-full transition-colors flex items-center px-3 py-2 text-sm font-medium rounded-md text-white bg-black/80 hover:bg-black focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:bg-gray-400 gap-2 truncate"}>
                          {<Translation.O id={"LDzfVJ"} />}
                        </a>]}
                    </div> : null]}
              </div>}
          </div>}
      </HeadlessuiReact5.I>;
};
