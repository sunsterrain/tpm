import { Box } from "../../shared/ui/Box.tsx";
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
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ExperienceRatingButton } from "./ui/ExperienceRatingButton.tsx";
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
} from "./ReviewWidgetElements.tsx";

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
        peSm="6"
        pbSm="6"
        w={showHeading ? "550px" : "400px"}
        concealed={!isFrameLoaded && reviewLinkURL}
      >
        <ShareYourExperienceCard>
          <SplitRow>
            {showHeading ? (
              <ShareYourExperienceHeading>
                <Trans id="I5kQvS" /* Share your experience 👇 */ />
              </ShareYourExperienceHeading>
            ) : (
              <Row>
                <Box
                  as="img"
                  src="/assets/testimonials/tonydinh.png"
                  width={40}
                  height={40}
                  rounded="full"
                />
                <Box ms="2">
                  <Stack textSize="sm" weight="medium">
                    Tony Dinh
                  </Stack>
                  <Box textSize="xs" className="text-gray-100">
                    <Trans id="7A7bWo" /* Founder @TypingMind */ />
                  </Box>
                </Box>
              </Row>
            )}
            <ReviewWidgetCloseButton
              data-element-id="review-widget-close-button"
              onClick={() => {
                setReviewLinkURL(null);
                if (!(showHeading || hasBadExperience)) {
                  trackVercelEvent("close-review-widget");
                }
              }}
              duration="200"
              position={showHeading ? "absolute" : undefined}
              end={showHeading ? "4" : undefined}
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
            box={!showHeading ? "1px" : undefined}
            opacity={!showHeading ? "none" : undefined}
          >
            <Box
              as="iframe"
              src={reviewLinkURL}
              width="100%"
              height={400}
              h="950px"
              maxHeight="calc(100vh-200px)"
              onLoad={() => {
                setIsFrameLoaded(true);
              }}
            />
            {showHeading && (
              <Row justify="center" mt="2" align="none">
                <ReviewWidgetSnoozeButton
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
                  <Trans id="y_AqEB" /* Remind me later */ />
                </ReviewWidgetSnoozeButton>
              </Row>
            )}
          </Stack>
          {showHeading || hasBadExperience ? null : (
            <Stack textAlign="center">
              <Paragraph scale="sm" opacity="dim">
                <Trans id="kIKiOK" /* Your sastifaction is our top priority! */ />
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
                      setHasBadExperience(true);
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
          {hasBadExperience ? (
            <Column textAlign="center" align="center">
              <Heading level={3} scale="lg" weight="medium">
                <Trans id="n8BVEC" /* Thanks for sharing! */ />
              </Heading>
              <Paragraph mt="1" scale="sm" opacity="dim">
                <Trans id="J59eBU" /* Let us know how we can make your experience better. */ />
              </Paragraph>
              <ReviewWidgetIdeasLink
                data-element-id="review-widget-ideas-link"
                onClick={() => {
                  setReviewLinkURL(null);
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
