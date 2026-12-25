import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { ClockIcon } from "../../shared/icons/ClockIcon.jsx";
import { useReviewMetrics } from "../account/accountPreferences.js";
import {
  CloseThinIcon,
  SmileIcon,
  FrownIcon,
} from "../../shared/icons/ReactIconsMediumPack.js";
import { trackVercelEvent } from "../account/accountHelpers.js";
import { countUserChats } from "../chat/history/chatList.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { useServerHostConfig } from "../../application/ServerHostConfigContext.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ExperienceRatingButton } from "../../shared/ui/buttons/ExperienceRatingButton.jsx";
import {
  GoodRow,
  HowsTypingMindWorkingForYouHeading,
  ReviewDivider,
  ReviewWidgetCloseButton,
  ReviewWidgetIdeasLink,
  ReviewWidgetPanel,
  ReviewWidgetSnoozeButton,
  ShareYourExperienceCard,
  ShareYourExperienceHeading,
} from "./ReviewWidgetElements.jsx";

function canAskForReview(reviewState) {
  if (reviewState.reviewLinkCreatedCount >= 10) return false;
  const snoozedAt =
    reviewState.snoozedAt && new Date(reviewState.snoozedAt).getTime();
  const lastReviewLinkCreatedAt =
    reviewState.lastReviewLinkCreatedAt &&
    new Date(reviewState.lastReviewLinkCreatedAt).getTime();
  if (snoozedAt && snoozedAt > lastReviewLinkCreatedAt) {
    if (Date.now() < snoozedAt + 6048e5) return false;
  } else if (
    lastReviewLinkCreatedAt &&
    Date.now() - lastReviewLinkCreatedAt < 2592e6
  )
    return false;
  return true;
}

export const ReviewWidget = ({ requestShowTip }) => {
  const chatRuntimeContext = useChatRuntimeContext();
  const [reviewMetrics, setReviewMetrics] = useReviewMetrics({});
  const [src, setSrc] = useState(null);
  const [isFrameLoaded, setIsFrameLoaded] = useState(false);
  const [showHeading, setShowHeading] = useState(false);
  const [showColumn, setShowColumn] = useState(false);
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
          const {
            reviewLink,
            lastReviewLinkCreatedAt,
            reviewLinkCreatedCount,
          } =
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
          if (
            !reviewLink ||
            (requestShowTip && !requestShowTip("TIP_REVIEW_APP"))
          )
            return;
          setSrc(reviewLink);
        } catch (error) {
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
    <Transition show={!!src}>
      <ReviewWidgetPanel
        data-element-id="review-widget-panel"
        className={joinClassNames(
          "sm:pb-6 sm:pe-6 data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]",
          !isFrameLoaded && src && "!duration-0 opacity-0 pointer-events-none",
          showHeading ? "w-[550px]" : "w-[400px]",
        )}
      >
        <ShareYourExperienceCard>
          <SplitRow>
            {showHeading ? (
              <ShareYourExperienceHeading>
                <Trans id="I5kQvS" /* Share your experience 👇 */ />
              </ShareYourExperienceHeading>
            ) : (
              <Row>
                <img
                  src="/assets/testimonials/tonydinh.png"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div className="ms-2">
                  <Stack textSize="sm" weight="medium">
                    Tony Dinh
                  </Stack>
                  <div className="text-xs text-gray-100">
                    <Trans id="7A7bWo" /* Founder @TypingMind */ />
                  </div>
                </div>
              </Row>
            )}
            <ReviewWidgetCloseButton
              data-element-id="review-widget-close-button"
              onClick={() => {
                setSrc(null);
                if (!(showHeading || showColumn)) {
                  trackVercelEvent("close-review-widget");
                }
              }}
              className={joinClassNames(
                "duration-200",
                showHeading && "absolute end-4",
              )}
            >
              <CloseThinIcon size={20} />
            </ReviewWidgetCloseButton>
          </SplitRow>
          <Row justify="center" align="none">
            <ReviewDivider />
          </Row>
          <Stack
            rounded="lg"
            overflow="hidden"
            className={joinClassNames(
              !showHeading && "w-[1px] h-[1px] opacity-0",
            )}
          >
            <iframe
              src={src}
              width="100%"
              height={400}
              className="h-[950px] max-h-[calc(100vh-200px)]"
              onLoad={() => {
                setIsFrameLoaded(true);
              }}
            />
            {showHeading && (
              <Row justify="center" mt="2" align="none">
                <ReviewWidgetSnoozeButton
                  data-element-id="review-widget-snooze-button"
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
                  <ClockIcon />
                  <span>
                    <Trans id="y_AqEB" /* Remind me later */ />
                  </span>
                </ReviewWidgetSnoozeButton>
              </Row>
            )}
          </Stack>
          {showHeading || showColumn ? null : (
            <Stack textAlign="center">
              <Paragraph scale="sm" opacity="dim">
                <Trans
                  id="kIKiOK" /* Your sastifaction is our top priority! */
                />
              </Paragraph>
              <HowsTypingMindWorkingForYouHeading>
                <Trans id="N3Bw7K" /* How's TypingMind working for you? */ />
              </HowsTypingMindWorkingForYouHeading>
              <GoodRow>
                <Column align="center" gap="1">
                  <ExperienceRatingButton
                    data-element-id="review-widget-good-experience-button"
                    onClick={() => {
                      setShowHeading(true);
                      trackVercelEvent("good-experience-feedback");
                    }}
                  >
                    <SmileIcon size={32} />
                  </ExperienceRatingButton>
                  <Text scale="sm">
                    <Trans id="OEEQKT" /* Good */ />
                  </Text>
                </Column>
                <Column align="center" gap="1">
                  <ExperienceRatingButton
                    data-element-id="review-widget-bad-experience-button"
                    onClick={() => {
                      setShowColumn(true);
                      trackVercelEvent("bad-experience-feedback");
                    }}
                  >
                    <FrownIcon size={32} />
                  </ExperienceRatingButton>
                  <Text scale="sm">
                    <Trans id="-f5Tkb" /* Bad */ />
                  </Text>
                </Column>
              </GoodRow>
            </Stack>
          )}
          {showColumn ? (
            <Column textAlign="center" align="center">
              <Heading level={3} scale="lg" weight="medium">
                <Trans id="n8BVEC" /* Thanks for sharing! */ />
              </Heading>
              <Paragraph mt="1" scale="sm" opacity="dim">
                <Trans
                  id="J59eBU" /* Let us know how we can make your experience better. */
                />
              </Paragraph>
              <ReviewWidgetIdeasLink
                data-element-id="review-widget-ideas-link"
                onClick={() => {
                  setSrc(null);
                }}
                href="https://typingmind.com/ideas"
                target="_blank"
              >
                <Trans id="LDzfVJ" /* Send Feedback */ />
              </ReviewWidgetIdeasLink>
            </Column>
          ) : null}
        </ShareYourExperienceCard>
      </ReviewWidgetPanel>
    </Transition>
  );
};
