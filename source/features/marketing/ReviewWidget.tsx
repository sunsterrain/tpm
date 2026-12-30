import { type ComponentProps, type ReactNode, useState } from "react";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { Button } from "../../shared/ui/Button.tsx";
import { IconButton } from "../../shared/ui/IconButton.tsx";

import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { ClockIcon } from "../../shared/icons/ClockIcon.tsx";
import { useReviewMetrics } from "../account/accountPreferences.ts";
import { CloseThinIcon, SmileIcon, FrownIcon } from "../../shared/icons/libraryIcons.ts";
import { trackVercelEvent } from "../account/accountHelpers.ts";
import { countUserChats } from "../chat/history/chatList.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";

import { ExperienceRatingButton } from "./ui/ExperienceRatingButton.tsx";

function canAskForReview(reviewState: Record<string, any>) {
  if (reviewState.reviewLinkCreatedCount >= 10) return false;
  const snoozedAt = reviewState.snoozedAt && new Date(reviewState.snoozedAt).getTime();
  const lastReviewLinkCreatedAt =
    reviewState.lastReviewLinkCreatedAt && new Date(reviewState.lastReviewLinkCreatedAt).getTime();
  if (snoozedAt && snoozedAt > lastReviewLinkCreatedAt) {
    if (Date.now() < snoozedAt + 604_800_000) return false;
  } else if (lastReviewLinkCreatedAt && Date.now() - lastReviewLinkCreatedAt < 2_592_000_000)
    return false;
  return true;
}

export const ReviewWidget = ({
  requestShowTip,
}: {
  requestShowTip: (tipID: string) => boolean;
}) => {
  const chatRuntimeContext = useChatRuntimeContext();
  const [reviewMetrics, setReviewMetrics] = useReviewMetrics({});
  const [reviewLinkURL, setReviewLinkURL] = useState<any>(null);
  const [isFrameLoaded, setIsFrameLoaded] = useState(false);
  const [showHeading, setShowHeading] = useState(false);
  const [hasBadExperience, setHasBadExperience] = useState(false);
  const serverHostConfig = useServerHostConfig();
  const managed = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  useMountEffect(() => {
    const abortController = new AbortController();
    (async () => {
      if (
        chatRuntimeContext?.lastVerifiedToken &&
        !managed &&
        canAskForReview(reviewMetrics) &&
        !((await countUserChats()) < 10)
      ) {
        try {
          const { reviewLink, lastReviewLinkCreatedAt, reviewLinkCreatedCount } =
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
            }).then((response) => response.json())) || {};
          if (lastReviewLinkCreatedAt) {
            setReviewMetrics((previousReviewMetrics) => ({
              ...previousReviewMetrics,
              snoozedAt: null,
              lastReviewLinkCreatedAt,
            }));
          }
          if (reviewLinkCreatedCount) {
            setReviewMetrics((previousReviewMetrics) => ({
              ...previousReviewMetrics,
              snoozedAt: null,
              reviewLinkCreatedCount,
            }));
          }
          if (!reviewLink || (requestShowTip && !requestShowTip("TIP_REVIEW_APP"))) return;
          setReviewLinkURL(reviewLink);
        } catch (error: any) {
          if (error.name === "AbortError") {
            console.log("Fetch aborted");
          } else {
            console.error("Error fetching review link: ", error);
          }
        }
      }
    })();
    return () => {
      abortController.abort();
    };
  });
  if (!chatRuntimeContext?.lastVerifiedToken || managed) return null;
  return (
    <Transition show={!!reviewLinkURL}>
      <ReviewWidgetPanel
        data-element-id="review-widget-panel"
        className={`sm:pe-6 sm:pb-6 ${showHeading ? "w-[550px]" : "w-[400px]"}`}
        concealed={!isFrameLoaded && reviewLinkURL}
      >
        <div className="relative p-4 rounded-xl text-white shadow-xl bg-[#4380FF]">
          <div className="flex justify-between items-center">
            {showHeading ? (
              <h3 className="text-lg w-full text-center">
                <Trans id="Share your experience 👇" />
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
                    <Trans id="Founder @TypingMind" />
                  </div>
                </div>
              </div>
            )}
            <Button
              className={`rounded-full p-1 text-white hover:bg-white hover:text-black duration-200 ${showHeading ? "absolute" : ""} ${showHeading ? "end-4" : ""}`}
              data-element-id="review-widget-close-button"
              onClick={() => {
                setReviewLinkURL(null);
                if (!(showHeading || hasBadExperience)) {
                  trackVercelEvent("close-review-widget");
                }
              }}
            >
              <CloseThinIcon size={20} />
            </Button>
          </div>
          <div className="flex justify-center">
            <div className="my-4 border-t border-gray-300 opacity-50 w-1/4" />
          </div>
          <div
            className={`rounded-lg overflow-hidden ${!showHeading ? "w-[1px] h-[1px]" : ""} ${!showHeading ? "opacity-0" : ""}`}
          >
            <iframe
              src={reviewLinkURL}
              width="100%"
              height={400}
              className="h-[950px] max-h-[calc(100vh-200px)]"
              onLoad={() => {
                setIsFrameLoaded(true);
              }}
            />
            {showHeading && (
              <div className="flex justify-center mt-2">
                <IconButton
                  className="text-white/80 hover:text-white flex items-center gap-1"
                  icon={<ClockIcon />}
                  data-element-id="review-widget-snooze-button"
                  onClick={async () => {
                    setReviewMetrics((previousReviewMetrics) => ({
                      ...previousReviewMetrics,
                      snoozedAt: new Date().toISOString(),
                    }));
                    setReviewLinkURL(null);
                    trackVercelEvent("snooze-review-widget");
                  }}
                  type="button"
                >
                  <Trans id="Remind me later" />
                </IconButton>
              </div>
            )}
          </div>
          {showHeading || hasBadExperience ? null : (
            <div className="text-center">
              <p className="text-sm opacity-75">
                <Trans id="Your sastifaction is our top priority!" />
              </p>
              <h3 className="mt-1 text-lg font-medium">
                <Trans id="How's TypingMind working for you?" />
              </h3>
              <div className="flex justify-center gap-4 mt-4">
                <ExperienceChoice
                  data-element-id="review-widget-good-experience-button"
                  onClick={() => {
                    setShowHeading(true);
                    trackVercelEvent("good-experience-feedback");
                  }}
                  icon={<SmileIcon size={32} />}
                  label={<Trans id="Good" />}
                />
                <ExperienceChoice
                  data-element-id="review-widget-bad-experience-button"
                  onClick={() => {
                    setHasBadExperience(true);
                    trackVercelEvent("bad-experience-feedback");
                  }}
                  icon={<FrownIcon size={32} />}
                  label={<Trans id="Bad" />}
                />
              </div>
            </div>
          )}
          {hasBadExperience ? (
            <div className="flex flex-col text-center items-center">
              <h3 className="text-lg font-medium">
                <Trans id="Thanks for sharing!" />
              </h3>
              <p className="mt-1 text-sm opacity-75">
                <Trans id="Let us know how we can make your experience better." />
              </p>
              <ReviewWidgetIdeasLink
                data-element-id="review-widget-ideas-link"
                onClick={() => {
                  setReviewLinkURL(null);
                }}
                href="https://typingmind.com/ideas"
                target="_blank"
              >
                <Trans id="Send Feedback" />
              </ReviewWidgetIdeasLink>
            </div>
          ) : null}
        </div>
      </ReviewWidgetPanel>
    </Transition>
  );
};

function ReviewWidgetPanel({
  concealed,
  className,
  ...props
}: Omit<ComponentProps<"div">, "concealed"> & { concealed: boolean }) {
  return (
    <div
      className={`transition data-[closed]:opacity-0 data-[enter]:data-[closed]:translate-y-[calc(100%+100px)] bottom-0 end-0 fixed p-4 sm:p-0 z-[100] max-w-full duration-300 ${
        joinClassNames(
          "data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]",
          concealed && "!duration-0 opacity-0 pointer-events-none",
        ) || ""
      } ${className ?? ""}`}
      {...props}
    />
  );
}

function ReviewWidgetIdeasLink(props: ComponentProps<"a">) {
  return (
    <a
      className="flex items-center text-white text-sm font-medium gap-2 truncate rounded-md mt-4 px-3 py-2 w-full transition-colors justify-center sm:justify-normal sm:w-fit bg-black/80 hover:bg-black focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:bg-gray-400"
      {...props}
    />
  );
}

interface ExperienceChoiceProps extends ComponentProps<typeof ExperienceRatingButton> {
  icon: ReactNode;
  label: ReactNode;
}

function ExperienceChoice({ icon, label, ...props }: ExperienceChoiceProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <ExperienceRatingButton {...props}>{icon}</ExperienceRatingButton>
      <span className="text-sm">{label}</span>
    </div>
  );
}
