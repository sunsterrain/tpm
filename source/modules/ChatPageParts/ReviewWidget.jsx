import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { useReviewMetrics, WidthHeightView33 } from "../ChatPage.jsx";
import {
  CloseThinIcon,
  SmileIcon,
  FrownIcon,
} from "../icons/ReactIconsMediumPack.jsx";
import { trackVercelEvent } from "../Account.jsx";
import {
  countUserChats,
  resolveApiOrigin,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import * as React from "react";
export const ReviewWidget = ({ requestShowTip }) => {
  let t = useChatRuntimeContext(),
    [reviewMetrics, setReviewMetrics] = useReviewMetrics({}),
    [n, i] = React.useState(null),
    [r, l] = React.useState(false),
    [o, d] = React.useState(false),
    [c, u] = React.useState(false),
    m = useServerHostConfig(),
    x = m.managed && !m.allowUserAPIKey;
  return (MountEffectHook(() => {
    let abortController = new AbortController();
    (async () => {
      if (
        t?.lastVerifiedToken &&
        !x &&
        ((e) => {
          if (e.reviewLinkCreatedCount >= 10) return false;
          let t = e.snoozedAt && new Date(e.snoozedAt).getTime(),
            s =
              e.lastReviewLinkCreatedAt &&
              new Date(e.lastReviewLinkCreatedAt).getTime();
          if (t && t > s) {
            if (Date.now() < t + 6048e5) return false;
          } else if (s && Date.now() - s < 2592e6) return false;
          return true;
        })(reviewMetrics) &&
        !((await countUserChats()) < 10)
      )
        try {
          let { reviewLink, lastReviewLinkCreatedAt, reviewLinkCreatedCount } =
            (await fetch(resolveApiOrigin() + "/api/request-review-link", {
              headers: {
                "Content-Type": "application/json",
                "x-license-token": t.lastVerifiedToken || "",
              },
              method: "POST",
              signal: abortController.signal,
              body: JSON.stringify({
                snoozedAt: reviewMetrics?.snoozedAt,
              }),
            }).then((e) => e.json())) || {};
          lastReviewLinkCreatedAt &&
            setReviewMetrics((e) => ({
              ...e,
              snoozedAt: null,
              lastReviewLinkCreatedAt,
            }));
          reviewLinkCreatedCount &&
            setReviewMetrics((e) => ({
              ...e,
              snoozedAt: null,
              reviewLinkCreatedCount,
            }));
          if (
            !reviewLink ||
            (requestShowTip && !requestShowTip("TIP_REVIEW_APP"))
          )
            return;
          i(reviewLink);
        } catch (error) {
          "AbortError" === error.name
            ? console.log("Fetch aborted")
            : console.error("Error fetching review link: ", error);
        }
    })();
    return () => {
      abortController.abort();
    };
  }),
  !t?.lastVerifiedToken || x) ? null : (
    <Transition show={!!n}>
      <div
        data-element-id="review-widget-panel"
        className={joinClassNames(
          !r && n && "!duration-0 opacity-0 pointer-events-none",
          "transition duration-300 fixed bottom-0 end-0 z-[100] max-w-full p-4 sm:p-0 sm:pb-6 sm:pe-6",
          o ? "w-[550px]" : "w-[400px]",
          "data-[closed]:opacity-0",
          "data-[enter]:data-[closed]:translate-y-[calc(100%+100px)]",
          "data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]",
        )}
      >
        <div className="shadow-xl rounded-xl bg-[#4380FF] p-4 text-white relative">
          <div className="flex items-center justify-between">
            {o ? (
              <h3 className="text-lg w-full text-center">
                <Trans id="I5kQvS" />
              </h3>
            ) : (
              <div className="flex items-center">
                <img
                  src="/assets/testimonials/tonydinh.png"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div className="ms-2">
                  <div className="text-sm font-medium">Tony Dinh</div>
                  <div className="text-xs text-gray-100">
                    <Trans id="7A7bWo" />
                  </div>
                </div>
              </div>
            )}
            <button
              data-element-id="review-widget-close-button"
              onClick={() => {
                i(null);
                o || c || trackVercelEvent("close-review-widget");
              }}
              className={joinClassNames(
                o && "absolute end-4",
                "text-white p-1 rounded-full hover:bg-white hover:text-black duration-200",
              )}
            >
              <CloseThinIcon size={20} />
            </button>
          </div>
          <div className="flex justify-center">
            <div className="border-t border-gray-300 w-1/4 my-4 opacity-50" />
          </div>
          <div
            className={joinClassNames(
              "overflow-hidden rounded-lg",
              !o && "w-[1px] h-[1px] opacity-0",
            )}
          >
            <iframe
              src={n}
              width="100%"
              height={400}
              className="h-[950px] max-h-[calc(100vh-200px)]"
              onLoad={() => {
                l(true);
              }}
            />
            {o && (
              <div className="flex justify-center mt-2">
                <button
                  data-element-id="review-widget-snooze-button"
                  onClick={async () => {
                    setReviewMetrics((e) => ({
                      ...e,
                      snoozedAt: new Date().toISOString(),
                    }));
                    i(null);
                    trackVercelEvent("snooze-review-widget");
                  }}
                  type="button"
                  className="p-2 text-white/80 hover:text-white flex items-center gap-1"
                >
                  <WidthHeightView33 />
                  <span>
                    <Trans id="y_AqEB" />
                  </span>
                </button>
              </div>
            )}
          </div>
          {o || c ? null : (
            <div className="text-center">
              <p className="text-sm opacity-75">
                <Trans id="kIKiOK" />
              </p>
              <h3 className="mt-1 text-lg font-medium">
                <Trans id="N3Bw7K" />
              </h3>
              <div className="flex justify-center gap-4 mt-4">
                <div className="flex flex-col items-center gap-1">
                  <button
                    data-element-id="review-widget-good-experience-button"
                    onClick={() => {
                      d(true);
                      trackVercelEvent("good-experience-feedback");
                    }}
                    className="bg-white/25 hover:bg-white hover:text-black rounded-md flex items-center justify-center w-12 h-12 duration-300"
                  >
                    <SmileIcon size={32} />
                  </button>
                  <span className="text-sm">
                    <Trans id="OEEQKT" />
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <button
                    data-element-id="review-widget-bad-experience-button"
                    onClick={() => {
                      u(true);
                      trackVercelEvent("bad-experience-feedback");
                    }}
                    className="bg-white/25 hover:bg-white hover:text-black rounded-md flex items-center justify-center w-12 h-12 duration-300"
                  >
                    <FrownIcon size={32} />
                  </button>
                  <span className="text-sm">
                    <Trans id="-f5Tkb" />
                  </span>
                </div>
              </div>
            </div>
          )}
          {c ? (
            <div className="text-center flex flex-col items-center">
              <h3 className="text-lg font-medium">
                <Trans id="n8BVEC" />
              </h3>
              <p className="mt-1 text-sm opacity-75">
                <Trans id="J59eBU" />
              </p>
              <a
                data-element-id="review-widget-ideas-link"
                onClick={() => {
                  i(null);
                }}
                href="https://typingmind.com/ideas"
                target="_blank"
                className="mt-4 sm:justify-normal justify-center sm:w-fit w-full transition-colors flex items-center px-3 py-2 text-sm font-medium rounded-md text-white bg-black/80 hover:bg-black focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:bg-gray-400 gap-2 truncate"
              >
                <Trans id="LDzfVJ" />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </Transition>
  );
};
