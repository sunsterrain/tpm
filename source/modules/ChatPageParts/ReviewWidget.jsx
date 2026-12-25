import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useReviewMetrics, ClockIcon } from "../ChatPage.jsx";
import {
  CloseThinIcon,
  SmileIcon,
  FrownIcon,
} from "../icons/ReactIconsMediumPack.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { countUserChats, resolveApiOrigin } from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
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
        ((reviewState) => {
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
        })(reviewMetrics) &&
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
      <Box
        data-element-id="review-widget-panel"
        toast="slideUp"
        edges="bottomEnd"
        position="fixed"
        padding="4"
        paddingSm="0"
        layer="100"
        maxWidth="full"
        duration="300"
        className={joinClassNames(
          "sm:pb-6 sm:pe-6 data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]",
          !isFrameLoaded && src && "!duration-0 opacity-0 pointer-events-none",
          showHeading ? "w-[550px]" : "w-[400px]",
        )}
      >
        <Box
          position="relative"
          padding="4"
          rounded="xl"
          tone="white"
          shadow="xl"
          className="bg-[#4380FF]"
        >
          <SplitRow>
            {showHeading ? (
              <Heading level={3} scale="lg" fullWidth layout="center">
                <Trans id="I5kQvS" /* Share your experience 👇 */ />
              </Heading>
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
            <Button
              data-element-id="review-widget-close-button"
              onClick={() => {
                setSrc(null);
                if (!(showHeading || showColumn)) {
                  trackVercelEvent("close-review-widget");
                }
              }}
              rounded="full"
              padding="icon"
              tone="white"
              hoverFill="whitePlain"
              hoverTone="blackPlain"
              className={joinClassNames(
                "duration-200",
                showHeading && "absolute end-4",
              )}
            >
              <CloseThinIcon size={20} />
            </Button>
          </SplitRow>
          <Row justify="center" align="none">
            <Box
              my="4"
              borderTop
              line="medium"
              opacity="half"
              className="w-1/4"
            />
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
                <IconButton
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
                  tone="whiteSoft"
                  hoverTone="white"
                  layout="row"
                  gap="1"
                >
                  <ClockIcon />
                  <span>
                    <Trans id="y_AqEB" /* Remind me later */ />
                  </span>
                </IconButton>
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
              <Heading level={3} mt="1" scale="lg" weight="medium">
                <Trans id="N3Bw7K" /* How's TypingMind working for you? */ />
              </Heading>
              <Row justify="center" gap="4" mt="4" align="none">
                <Column align="center" gap="1">
                  <Button
                    data-element-id="review-widget-good-experience-button"
                    onClick={() => {
                      setShowHeading(true);
                      trackVercelEvent("good-experience-feedback");
                    }}
                    layout="rowCenter"
                    box="12"
                    rounded="md"
                    hoverFill="whitePlain"
                    hoverTone="blackPlain"
                    className="bg-white/25 duration-300"
                  >
                    <SmileIcon size={32} />
                  </Button>
                  <Text scale="sm">
                    <Trans id="OEEQKT" /* Good */ />
                  </Text>
                </Column>
                <Column align="center" gap="1">
                  <Button
                    data-element-id="review-widget-bad-experience-button"
                    onClick={() => {
                      setShowColumn(true);
                      trackVercelEvent("bad-experience-feedback");
                    }}
                    layout="rowCenter"
                    box="12"
                    rounded="md"
                    hoverFill="whitePlain"
                    hoverTone="blackPlain"
                    className="bg-white/25 duration-300"
                  >
                    <FrownIcon size={32} />
                  </Button>
                  <Text scale="sm">
                    <Trans id="-f5Tkb" /* Bad */ />
                  </Text>
                </Column>
              </Row>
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
              <Anchor
                data-element-id="review-widget-ideas-link"
                onClick={() => {
                  setSrc(null);
                }}
                href="https://typingmind.com/ideas"
                target="_blank"
                layout="row"
                tone="white"
                scale="sm"
                weight="medium"
                gap="2"
                truncate
                rounded="md"
                mt="4"
                px="3"
                py="2"
                fullWidth
                transition="colors"
                justify="center"
                className="sm:justify-normal sm:w-fit bg-black/80 hover:bg-black focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:bg-gray-400"
              >
                <Trans id="LDzfVJ" /* Send Feedback */ />
              </Anchor>
            </Column>
          ) : null}
        </Box>
      </Box>
    </Transition>
  );
};
