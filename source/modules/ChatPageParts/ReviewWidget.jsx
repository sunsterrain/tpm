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
import { Row, RowBetween } from "../components/layout/Row.jsx";
import { ReviewWidgetSnoozeButton } from "../components/buttons/ReviewWidgetSnoozeButton.jsx";
import { ReviewWidgetGoodExperienceButton } from "../components/buttons/ReviewWidgetGoodExperienceButton.jsx";
import { SmallText } from "../components/text/Text.jsx";
import { ReviewWidgetBadExperienceButton } from "../components/buttons/ReviewWidgetBadExperienceButton.jsx";
import { ReviewWidgetIdeasLink } from "../components/links/ReviewWidgetIdeasLink.jsx";
export const ReviewWidget = ({ requestShowTip }) => {
  let chatRuntimeContext = useChatRuntimeContext(),
    [reviewMetrics, setReviewMetrics] = useReviewMetrics({}),
    [src, setSrc] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false),
    serverHostConfig = useServerHostConfig(),
    managed = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  return (MountEffectHook(() => {
    let abortController = new AbortController();
    (async () => {
      if (
        chatRuntimeContext?.lastVerifiedToken &&
        !managed &&
        ((value) => {
          if (value.reviewLinkCreatedCount >= 10) return false;
          let snoozedAt =
              value.snoozedAt && new Date(value.snoozedAt).getTime(),
            lastReviewLinkCreatedAt =
              value.lastReviewLinkCreatedAt &&
              new Date(value.lastReviewLinkCreatedAt).getTime();
          if (snoozedAt && snoozedAt > lastReviewLinkCreatedAt) {
            if (Date.now() < snoozedAt + 6048e5) return false;
          } else if (
            lastReviewLinkCreatedAt &&
            Date.now() - lastReviewLinkCreatedAt < 2592e6
          )
            return false;
          return true;
        })(reviewMetrics) &&
        !((await countUserChats()) < 10)
      )
        try {
          let { reviewLink, lastReviewLinkCreatedAt, reviewLinkCreatedCount } =
            (await fetch(resolveApiOrigin() + "/api/request-review-link", {
              headers: {
                "Content-Type": "application/json",
                "x-license-token": chatRuntimeContext.lastVerifiedToken || "",
              },
              method: "POST",
              signal: abortController.signal,
              body: JSON.stringify({
                snoozedAt: reviewMetrics?.snoozedAt,
              }),
            }).then((result) => result.json())) || {};
          lastReviewLinkCreatedAt &&
            setReviewMetrics((previousReviewMetrics) => ({
              ...previousReviewMetrics,
              snoozedAt: null,
              lastReviewLinkCreatedAt,
            }));
          reviewLinkCreatedCount &&
            setReviewMetrics((previousReviewMetrics) => ({
              ...previousReviewMetrics,
              snoozedAt: null,
              reviewLinkCreatedCount,
            }));
          if (
            !reviewLink ||
            (requestShowTip && !requestShowTip("TIP_REVIEW_APP"))
          )
            return;
          setSrc(reviewLink);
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
  !chatRuntimeContext?.lastVerifiedToken || managed) ? null : (
    <Transition show={!!src}>
      <div
        data-element-id="review-widget-panel"
        className={joinClassNames(
          !flag && src && "!duration-0 opacity-0 pointer-events-none",
          "transition duration-300 fixed bottom-0 end-0 z-[100] max-w-full p-4 sm:p-0 sm:pb-6 sm:pe-6",
          flag2 ? "w-[550px]" : "w-[400px]",
          "data-[closed]:opacity-0",
          "data-[enter]:data-[closed]:translate-y-[calc(100%+100px)]",
          "data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]",
        )}
      >
        <div className="shadow-xl rounded-xl bg-[#4380FF] p-4 text-white relative">
          <RowBetween>
            {flag2 ? (
              <h3 className="text-lg w-full text-center">
                <Trans id="I5kQvS" />
              </h3>
            ) : (
              <Row>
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
              </Row>
            )}
            <button
              data-element-id="review-widget-close-button"
              onClick={() => {
                setSrc(null);
                flag2 || flag3 || trackVercelEvent("close-review-widget");
              }}
              className={joinClassNames(
                flag2 && "absolute end-4",
                "text-white p-1 rounded-full hover:bg-white hover:text-black duration-200",
              )}
            >
              <CloseThinIcon size={20} />
            </button>
          </RowBetween>
          <div className="flex justify-center">
            <div className="border-t border-gray-300 w-1/4 my-4 opacity-50" />
          </div>
          <div
            className={joinClassNames(
              "overflow-hidden rounded-lg",
              !flag2 && "w-[1px] h-[1px] opacity-0",
            )}
          >
            <iframe
              src={src}
              width="100%"
              height={400}
              className="h-[950px] max-h-[calc(100vh-200px)]"
              onLoad={() => {
                setFlag(true);
              }}
            />
            {flag2 && (
              <div className="flex justify-center mt-2">
                <ReviewWidgetSnoozeButton
                  onClick={async () => {
                    setReviewMetrics((previousReviewMetrics) => ({
                      ...previousReviewMetrics,
                      snoozedAt: new Date().toISOString(),
                    }));
                    setSrc(null);
                    trackVercelEvent("snooze-review-widget");
                  }}
                  type="button"
                >
                  <WidthHeightView33 />
                  <span>
                    <Trans id="y_AqEB" />
                  </span>
                </ReviewWidgetSnoozeButton>
              </div>
            )}
          </div>
          {flag2 || flag3 ? null : (
            <div className="text-center">
              <p className="text-sm opacity-75">
                <Trans id="kIKiOK" />
              </p>
              <h3 className="mt-1 text-lg font-medium">
                <Trans id="N3Bw7K" />
              </h3>
              <div className="flex justify-center gap-4 mt-4">
                <div className="flex flex-col items-center gap-1">
                  <ReviewWidgetGoodExperienceButton
                    onClick={() => {
                      setFlag2(true);
                      trackVercelEvent("good-experience-feedback");
                    }}
                  >
                    <SmileIcon size={32} />
                  </ReviewWidgetGoodExperienceButton>
                  <SmallText>
                    <Trans id="OEEQKT" />
                  </SmallText>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ReviewWidgetBadExperienceButton
                    onClick={() => {
                      setFlag3(true);
                      trackVercelEvent("bad-experience-feedback");
                    }}
                  >
                    <FrownIcon size={32} />
                  </ReviewWidgetBadExperienceButton>
                  <SmallText>
                    <Trans id="-f5Tkb" />
                  </SmallText>
                </div>
              </div>
            </div>
          )}
          {flag3 ? (
            <div className="text-center flex flex-col items-center">
              <h3 className="text-lg font-medium">
                <Trans id="n8BVEC" />
              </h3>
              <p className="mt-1 text-sm opacity-75">
                <Trans id="J59eBU" />
              </p>
              <ReviewWidgetIdeasLink
                onClick={() => {
                  setSrc(null);
                }}
                href="https://typingmind.com/ideas"
                target="_blank"
              >
                <Trans id="LDzfVJ" />
              </ReviewWidgetIdeasLink>
            </div>
          ) : null}
        </div>
      </div>
    </Transition>
  );
};
