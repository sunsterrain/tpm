import { useMountEffect } from "../ui/MountEffectHook.jsx";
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
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
export const ReviewWidget = ({ requestShowTip }) => {
  let chatRuntimeContext = useChatRuntimeContext(),
    [reviewMetrics, setReviewMetrics] = useReviewMetrics({}),
    [src, setSrc] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false),
    serverHostConfig = useServerHostConfig(),
    managed = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  return (useMountEffect(() => {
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
          error.name === "AbortError"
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
          <SplitRow>
            {flag2 ? (
              <Heading level={3} scale="lg" fullWidth layout="center">
                <Trans id="I5kQvS" />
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
          </SplitRow>
          <Row justify="center" align="none">
            <div className="border-t border-gray-300 w-1/4 my-4 opacity-50" />
          </Row>
          <Stack
            rounded="lg"
            overflow="hidden"
            className={joinClassNames(!flag2 && "w-[1px] h-[1px] opacity-0")}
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
                  className="text-white/80 hover:text-white"
                  layout="row"
                  gap="1"
                >
                  <WidthHeightView33 />
                  <span>
                    <Trans id="y_AqEB" />
                  </span>
                </IconButton>
              </Row>
            )}
          </Stack>
          {flag2 || flag3 ? null : (
            <Stack textAlign="center">
              <Paragraph scale="sm" className="opacity-75">
                <Trans id="kIKiOK" />
              </Paragraph>
              <Heading level={3} mt="1" scale="lg" weight="medium">
                <Trans id="N3Bw7K" />
              </Heading>
              <Row justify="center" gap="4" mt="4" align="none">
                <Column align="center" gap="1">
                  <button
                    data-element-id="review-widget-good-experience-button"
                    onClick={() => {
                      setFlag2(true);
                      trackVercelEvent("good-experience-feedback");
                    }}
                    className="bg-white/25 hover:bg-white hover:text-black rounded-md flex items-center justify-center w-12 h-12 duration-300"
                  >
                    <SmileIcon size={32} />
                  </button>
                  <Text scale="sm">
                    <Trans id="OEEQKT" />
                  </Text>
                </Column>
                <Column align="center" gap="1">
                  <button
                    data-element-id="review-widget-bad-experience-button"
                    onClick={() => {
                      setFlag3(true);
                      trackVercelEvent("bad-experience-feedback");
                    }}
                    className="bg-white/25 hover:bg-white hover:text-black rounded-md flex items-center justify-center w-12 h-12 duration-300"
                  >
                    <FrownIcon size={32} />
                  </button>
                  <Text scale="sm">
                    <Trans id="-f5Tkb" />
                  </Text>
                </Column>
              </Row>
            </Stack>
          )}
          {flag3 ? (
            <Column textAlign="center" align="center">
              <Heading level={3} scale="lg" weight="medium">
                <Trans id="n8BVEC" />
              </Heading>
              <Paragraph mt="1" scale="sm" className="opacity-75">
                <Trans id="J59eBU" />
              </Paragraph>
              <a
                data-element-id="review-widget-ideas-link"
                onClick={() => {
                  setSrc(null);
                }}
                href="https://typingmind.com/ideas"
                target="_blank"
                className="mt-4 sm:justify-normal justify-center sm:w-fit w-full transition-colors flex items-center px-3 py-2 text-sm font-medium rounded-md text-white bg-black/80 hover:bg-black focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:bg-gray-400 gap-2 truncate"
              >
                <Trans id="LDzfVJ" />
              </a>
            </Column>
          ) : null}
        </div>
      </div>
    </Transition>
  );
};
