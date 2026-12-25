import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import {
  useWidenMultiResponse,
  useContentWidth,
  ArrowRightFromFrameIcon,
} from "../ChatPage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Popover } from "@headlessui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ModelSearchInput } from "./ModelSearchInput.jsx";
import { FinalizeResponseResetPromptButton } from "./FinalizeResponseResetPromptButton.jsx";
import { ResponseItem } from "./ResponseItem.jsx";
import { ResponseDeltaMessageView } from "./ResponseDeltaMessageView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { RedCornerDot } from "../components/common/RedCornerDot.jsx";
import { Box } from "../components/ui/Box.jsx";
import { PopoverCard } from "../components/ui/PopoverCard.jsx";
import { PopoverTrigger } from "../components/ui/PopoverTrigger.jsx";
export function MultiResponseGroup({
  getModelInfo,
  lookupPluginByCallParam,
  onSetPrimaryResponse,
  onDeleteResponseItem,
  message,
  getGenerator,
  onAddFinalizeResponseClicked,
  onAddNewResponseClicked,
  availableModels = [],
  showModelSelection = true,
  onResponseReplied,
  onShowResponseInfo,
  showMultiResponseInfo,
  isLastMessageInThread,
  renderMessage,
  renderAvatar,
  showThinkingBlock,
  searchMatchedResponseID,
  readOnly = false,
}) {
  const { _: translate } = useLingui();
  const [widenMultiResponse, setWidenMultiResponse] =
    useWidenMultiResponse(false);
  const [contentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH);
  const items = useMemo(
    () => (message.responses || []).filter(Boolean),
    [message.responses],
  );
  const [_, setActiveResponseID] = useState(
    searchMatchedResponseID || message.primaryResponseID || items[0]?.id,
  );
  const [hasSearchMatchedResponseID, setHasSearchMatchedResponseID] = useState(
    !!searchMatchedResponseID || !message.primaryResponseID,
  );
  const [id, setId] = useState(null);
  const [expandedResponses, setExpandedResponses] = useState({});
  const handleFindIndex = useMemo(
    () => items.findIndex((item) => item.id === _),
    [items, _],
  );
  const matches = handleFindIndex > 0;
  const matches2 = handleFindIndex < items.length - 1;
  const divRef = useRef(null);
  const ref = useRef(null);
  const isAutoScrollingRef = useRef(false);
  const found = items.find((item) => item.id === message.primaryResponseID);
  const getGenerator2 = useMemo(
    () => (!readOnly && found ? getGenerator(found.id) : null),
    [found, getGenerator, readOnly],
  );
  const [deltaMessage, setDeltaMessage] = useState(null);
  const [loading, setLoading] = useState(
    !!getGenerator2 && !getGenerator2.isClosed(),
  );
  const finalized = useMemo(() => items.some((item) => item.combined), [items]);
  const primaryResponseIDRef = useRef(message.primaryResponseID);
  useEffect(() => {
    if (readOnly) return;
    const cleanups = [];
    for (const item of items) {
      const generator = getGenerator(item.id);
      if (!generator || generator.isClosed()) continue;
      setExpandedResponses((previousRecord) => ({
        ...previousRecord,
        [item.id]: true,
      }));
      const handleStreamChunk = () => {
        setExpandedResponses((previousRecord) => ({
          ...previousRecord,
          [item.id]: false,
        }));
      };
      generator.on("closed", handleStreamChunk);
      cleanups.push(() => {
        generator.off("closed", handleStreamChunk);
      });
    }
    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, [items, getGenerator, readOnly]);
  useEffect(() => {
    if (!getGenerator2 || getGenerator2.isClosed()) {
      setLoading(false);
      setDeltaMessage(null);
      return;
    }
    setLoading(true);
    const handleStreamChunk = (deltaMessage) => {
      setDeltaMessage(deltaMessage);
      setLoading(true);
    };
    const handleStreamClosed = () => {
      setLoading(false);
      setDeltaMessage(null);
    };
    getGenerator2.on("streamTextChunk", handleStreamChunk);
    getGenerator2.on("closed", handleStreamClosed);
    return () => {
      getGenerator2.off("streamTextChunk", handleStreamChunk);
      getGenerator2.off("closed", handleStreamClosed);
    };
  }, [getGenerator2]);
  useEffect(() => {
    if (
      !readOnly &&
      hasSearchMatchedResponseID &&
      message.primaryResponseID &&
      !primaryResponseIDRef.current
    ) {
      setHasSearchMatchedResponseID(false);
    }
  }, [message.primaryResponseID, readOnly]);
  const hasSearchMatchedResponseIDRef = useRef(!!searchMatchedResponseID);
  useEffect(() => {
    if (hasSearchMatchedResponseIDRef.current) {
      hasSearchMatchedResponseIDRef.current = false;
      return;
    }
    if (hasSearchMatchedResponseID && message.primaryResponseID) {
      setId(message.primaryResponseID);
      setActiveResponseID(message.primaryResponseID);
      scrollToResponse(message.primaryResponseID);
    }
  }, [hasSearchMatchedResponseID, message.primaryResponseID]);
  useEffect(() => {
    if (searchMatchedResponseID) {
      if (!hasSearchMatchedResponseID) {
        hasSearchMatchedResponseIDRef.current = true;
        setHasSearchMatchedResponseID(true);
      }
      setActiveResponseID(searchMatchedResponseID);
      scrollToResponse(searchMatchedResponseID, {
        horizontalOnly: true,
        behavior: "auto",
      });
    }
  }, [searchMatchedResponseID]);
  const modelInfoByResponse = Object.fromEntries(
    items.map((item) => [
      item.id,
      item.modelInfo ||
        getModelInfo(item.model) || {
          title: item.model,
        },
    ]),
  );
  const scrollToResponse = (
    id,
    { horizontalOnly = false, behavior = "smooth" } = {},
  ) => {
    if (!id) return;
    const tryScroll = (attemptsLeft) => {
      const element = document.getElementById("response-" + id);
      if (!(element && element.getClientRects().length > 0)) {
        if (attemptsLeft > 0) {
          requestAnimationFrame(() => tryScroll(attemptsLeft - 1));
        }
        return;
      }
      if (divRef.current) {
        isAutoScrollingRef.current = true;
        const amount = element.offsetLeft - divRef.current.offsetLeft;
        const NumberResult = Number(
          window
            .getComputedStyle(divRef.current, null)
            ?.getPropertyValue("padding-left")
            ?.replace("px", ""),
        );
        divRef.current.scrollTo({
          left: amount - NumberResult - 10,
          behavior,
        });
        clearTimeout(ref.current);
        ref.current = setTimeout(() => {
          isAutoScrollingRef.current = false;
        }, 2e3);
      }
      if (horizontalOnly) return;
      const scrollContainer = document.querySelector(
        '[data-element-id="chat-space-middle-part"]',
      );
      if (scrollContainer) {
        const elements = element.querySelectorAll(
          '[data-element-id="response-block"][data-message-role="user"]',
        );
        const lastContentElement = elements[elements.length - 1];
        const contentElement =
          element.querySelector('[data-element-id="multi-response-content"]') ||
          element;
        const scrollTop = scrollContainer.scrollTop;
        const rect = scrollContainer.getBoundingClientRect();
        const amount =
          scrollTop +
          ((lastContentElement || contentElement).getBoundingClientRect().top -
            rect.top) -
          128;
        const matches = Math.abs(scrollTop - amount) < 5;
        requestAnimationFrame(() => {
          scrollContainer.scrollTo({
            top: amount,
            behavior: matches ? "auto" : "smooth",
          });
        });
      }
    };
    tryScroll(5);
  };
  useEffect(() => {
    const current = divRef.current;
    if (!current) return;
    const handleScroll = () => {
      if (isAutoScrollingRef.current) return;
      const rect = current.getBoundingClientRect();
      const amount = rect.left + rect.width / 2;
      let id = null;
      let closestDistance = 1 / 0;
      items.forEach((item) => {
        const element = document.getElementById("response-" + item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          const distance = Math.abs(rect.left + rect.width / 2 - amount);
          if (distance < closestDistance) {
            closestDistance = distance;
            id = item.id;
          }
        }
      });
      if (id && id !== _) {
        setActiveResponseID(id);
        setId(null);
      }
    };
    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [items, _]);
  useEffect(() => {
    if (readOnly) return;
    const current = divRef.current;
    if (!current || searchMatchedResponseID) return;
    const NumberResult = Number(
      window
        .getComputedStyle(current, null)
        ?.getPropertyValue("padding-left")
        ?.replace("px", ""),
    );
    const left = Math.min(
      (current.scrollWidth - current.clientWidth) / 2,
      NumberResult,
    );
    current.scrollTo({
      left,
      behavior: "auto",
    });
  }, [readOnly]);
  if (!items.length) return null;
  const response = found || items.find((item) => item.id === _) || items[0];
  return (
    <div
      data-element-id="multi-response-group"
      data-element-key={message.uuid}
      className={joinClassNames(
        message.contextClearedAt ? "opacity-50 hover:opacity-100" : "",
      )}
    >
      <Stack
        mb="2"
        mt="2"
        mx="auto"
        className={joinClassNames()}
        style={{
          maxWidth: contentWidth,
        }}
      >
        <Button
          data-element-id="multi-response-select-mode-button"
          type="button"
          aria-expanded={hasSearchMatchedResponseID}
          onClick={() => {
            const isMissing = !hasSearchMatchedResponseID;
            setHasSearchMatchedResponseID(isMissing);
            if (!readOnly) {
              if (isMissing || found) {
                if (
                  isMissing &&
                  message.primaryResponseID &&
                  isLastMessageInThread
                ) {
                  onSetPrimaryResponse({
                    messageUUID: message.uuid,
                    responseID: null,
                  });
                }
              } else {
                onSetPrimaryResponse({
                  messageUUID: message.uuid,
                  responseID: items[0].id,
                });
              }
            }
          }}
          layout="inlineCenter"
          gap="2"
          scale="sm"
          tone="captionGray"
          weight="medium"
          extraClassName="hover:text-gray-700 dark:text-white/80 dark:hover:text-white/100 ps-2"
        >
          {hasSearchMatchedResponseID ? (
            <span>
              <Trans id="4naYOx" /* Multi-model response */ />
            </span>
          ) : (
            <Text layout="rowStart" ms="2">
              {items.map((item) => (
                <Text
                  position="relative"
                  className={joinClassNames(
                    "-ms-2",
                    item.id === message.primaryResponseID
                      ? "outline outline-1 outline-green-500 rounded-full border border-white dark:border-gray-600"
                      : "",
                  )}
                  key={item.id}
                >
                  {item.combined ? (
                    <Text
                      layout="row"
                      fill="gray"
                      box="4"
                      rounded="full"
                      position="relative"
                      justify="center"
                    >
                      <ArrowRightFromFrameIcon className="w-3 h-3" />
                    </Text>
                  ) : (
                    <ModelAndProviderIcons
                      model={item.model}
                      size="extra-small"
                      defaultURL={modelInfoByResponse[item.id]?.iconUrl}
                    />
                  )}
                </Text>
              ))}
            </Text>
          )}
          {hasSearchMatchedResponseID ? (
            <ChevronDownIcon className="w-4 h-4" />
          ) : (
            <ChevronRightIcon className="w-4 h-4" />
          )}
        </Button>
      </Stack>
      {hasSearchMatchedResponseID ? (
        <>
          <Box
            position="sticky"
            mx="auto"
            insetTo="top"
            className="z-[5]"
            style={{
              maxWidth: contentWidth,
            }}
          >
            <Stack
              layout="wrap"
              fill="main"
              align="center"
              justify="start"
              gap="1"
              px="2"
              gapSm="2"
              fitWidth
              maxWidth="full"
              className="-ms-2 sm:rounded-b-xl sm:flex-wrap"
            >
              {items.map((item) => (
                <IconButton
                  data-element-id="multi-response-tab"
                  data-element-key={item.id}
                  data-tooltip-id="global"
                  data-tooltip-content={
                    (item.combined
                      ? translate({
                          id: "ahsC2t" /* Finalized by */,
                        })
                      : "") + modelInfoByResponse[item.id]?.title || item.model
                  }
                  onClick={() => {
                    setActiveResponseID(item.id);
                    setId(item.id);
                    scrollToResponse(item.id);
                  }}
                  layout="rowStart"
                  gap="2"
                  transition="colors"
                  padding="icon"
                  wrap="nowrap"
                  className={joinClassNames(
                    "sm:p-2 border-b-2",
                    item.id === _
                      ? "border-blue-500"
                      : "border-transparent hover:border-blue-300",
                  )}
                  key={item.id}
                >
                  <Text
                    position="relative"
                    className={joinClassNames(
                      item.id === message.primaryResponseID
                        ? "outline outline-2 outline-green-500 rounded-full outline-offset-2"
                        : "",
                    )}
                  >
                    {item.combined ? (
                      <Text
                        layout="row"
                        fill="gray"
                        box="7"
                        rounded="full"
                        position="relative"
                        justify="center"
                      >
                        <ArrowRightFromFrameIcon />
                        <span className="absolute -bottom-2 -end-2">
                          <ModelAndProviderIcons
                            model={item.model}
                            size="extra-small"
                            defaultURL={modelInfoByResponse[item.id]?.iconUrl}
                          />
                        </span>
                      </Text>
                    ) : (
                      <ModelAndProviderIcons
                        model={item.model}
                        size="rounded-small"
                        defaultURL={modelInfoByResponse[item.id]?.iconUrl}
                      />
                    )}
                    {item.error ? <RedCornerDot /> : null}
                    {expandedResponses[item.id] ? (
                      <Text
                        edges="bottomEnd"
                        box="2"
                        rounded="full"
                        position="absolute"
                        fill="green"
                        pulse
                      />
                    ) : null}
                  </Text>
                </IconButton>
              ))}
              {!readOnly && showModelSelection ? (
                <Stack
                  line="grayStrong"
                  layout="row"
                  align="center"
                  justify="center"
                  gap="4"
                  ps="4"
                  sideLine="start"
                >
                  {availableModels.length ? (
                    <Popover className="relative">
                      {({ open, close }) => (
                        <>
                          <PopoverTrigger
                            data-element-id="multi-response-add-model-button"
                            data-tooltip-id="global"
                            data-tooltip-content={translate({
                              id: "0eL7n8" /* Add a response from a new model */,
                            })}
                            layout="rowCenter"
                            box="7"
                            tone="grayLight"
                            rounded="full"
                            transition="colors"
                            position="relative"
                            border
                            line="gray500"
                            fill={open ? "grayDeep" : undefined}
                            hoverFill={open ? undefined : "gray"}
                          >
                            <PlusIcon />
                          </PopoverTrigger>
                          <PopoverCard
                            data-element-id="multi-response-add-model-panel"
                            anchor="bottom"
                            surface="card"
                            rounded="2xl"
                            padding="2"
                            offset="3"
                            layer="100"
                            textSize="sm"
                            className="w-[300px]"
                          >
                            <ModelSearchInput
                              onSelected={(event) => {
                                const onAddNewResponseClickedResult =
                                  onAddNewResponseClicked({
                                    messageUUID: message.uuid,
                                    modelID: event.id,
                                  });
                                close();
                                setTimeout(() => {
                                  setActiveResponseID(
                                    onAddNewResponseClickedResult.id,
                                  );
                                  setLoading(true);
                                  scrollToResponse(
                                    onAddNewResponseClickedResult.id,
                                  );
                                  setId(onAddNewResponseClickedResult.id);
                                }, 100);
                              }}
                              size="rounded-small"
                              setModel={() => {}}
                              allModels={availableModels}
                            />
                          </PopoverCard>
                        </>
                      )}
                    </Popover>
                  ) : null}
                  {finalized ? null : (
                    <Popover className="relative">
                      {({ close, open }) => (
                        <>
                          <PopoverTrigger
                            data-element-id="multi-response-add-finalize-button"
                            data-tooltip-id="global"
                            data-tooltip-content={translate({
                              id: "sXf8fi" /* Add a finalize response that combine all existing responses */,
                            })}
                            layout="rowCenter"
                            box="7"
                            tone="grayLight"
                            rounded="full"
                            transition="colors"
                            position="relative"
                            border
                            line="gray500"
                            fill={open ? "grayDeep" : undefined}
                            hoverFill={open ? undefined : "gray"}
                          >
                            <ArrowRightFromFrameIcon />
                          </PopoverTrigger>
                          <PopoverCard
                            data-element-id="multi-response-add-finalize-panel"
                            anchor="bottom"
                            surface="card"
                            rounded="2xl"
                            padding="4"
                            offset="3"
                            layer="100"
                            width="screen"
                            textSize="sm"
                            className="sm:w-[360px]"
                          >
                            <FinalizeResponseResetPromptButton
                              availableModels={availableModels}
                              onSelected={({ model, finalizePrompt }) => {
                                const onAddFinalizeResponseClickedResult =
                                  onAddFinalizeResponseClicked({
                                    messageUUID: message.uuid,
                                    modelID: model.id,
                                    finalizePrompt,
                                  });
                                close();
                                setActiveResponseID(
                                  onAddFinalizeResponseClickedResult.id,
                                );
                                setHasSearchMatchedResponseID(false);
                                setLoading(true);
                              }}
                            />
                          </PopoverCard>
                        </>
                      )}
                    </Popover>
                  )}
                </Stack>
              ) : null}
            </Stack>
          </Box>
          {readOnly || message.primaryResponseID ? null : (
            <div
              className={joinClassNames("z-[5] mx-auto")}
              style={{
                maxWidth: contentWidth,
              }}
            >
              <Stack textSize="xs" pt="4" tone="captionGray" px="2">
                <InfoCircleIcon className="inline w-4 h-4 me-1 text-green-500" />
                <Trans
                  id="HHtxz6"
                  /* Pick a primary response or continue the chat in parallel with {0} models. */ values={{
                    0: items.length,
                  }}
                />
              </Stack>
            </div>
          )}
          {items.length > 1 ? (
            <Box
              from="smallFlex"
              align="center"
              justify="between"
              position="sticky"
              mx="auto"
              clickThrough
              maxWidth="full"
              className="-mt-6 top-1/2 z-[5]"
            >
              {matches ? (
                <Button
                  data-element-id="multi-response-previous-button"
                  onClick={() => {
                    if (matches) {
                      const item = items[handleFindIndex - 1];
                      setActiveResponseID(item.id);
                      setId(item.id);
                      scrollToResponse(item.id);
                    }
                  }}
                  variant="floating"
                  layout="rowCenter"
                  box="10"
                  rounded="full"
                  transition="all"
                  layer="10"
                  clickable
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "mll8XW" /* Previous response */,
                  })}
                >
                  <ChevronLeftIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </Button>
              ) : (
                <div />
              )}
              {matches2 ? (
                <Button
                  data-element-id="multi-response-next-button"
                  onClick={() => {
                    if (matches2) {
                      const item = items[handleFindIndex + 1];
                      setActiveResponseID(item.id);
                      setId(item.id);
                      scrollToResponse(item.id);
                    }
                  }}
                  variant="floating"
                  layout="rowCenter"
                  box="10"
                  rounded="full"
                  transition="all"
                  layer="10"
                  clickable
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "13MqoW" /* Next response */,
                  })}
                >
                  <ChevronRightIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </Button>
              ) : (
                <div />
              )}
            </Box>
          ) : null}
          <Stack
            ref={divRef}
            layout="block"
            className="sm:flex"
            align="stretch"
            justify="start"
            gap="4"
            py="4"
            px="2"
            pxSm="4"
            pb="20"
            overflow="xAuto"
            extraClassName="no-scrollbar"
            style={{
              paddingLeft: `max(calc((100% - ${contentWidth}px)/2), 5px)`,
              paddingRight: `max(calc((100% - ${contentWidth}px)/2), 5px)`,
            }}
          >
            {items.map((response) => (
              <ResponseItem
                className={response.id === _ ? "" : "hidden sm:block"}
                response={response}
                showThinkingBlock={showThinkingBlock}
                readOnly={readOnly}
                muted={
                  !readOnly &&
                  message.primaryResponseID &&
                  message.primaryResponseID !== response.id
                }
                modelInfo={modelInfoByResponse[response.id]}
                generator={readOnly ? null : getGenerator(response.id)}
                isPrimary={response.id === found?.id}
                isHighlighted={id === response.id}
                onTitleClick={() => {
                  setActiveResponseID(response.id);
                  setId(null);
                  scrollToResponse(response.id);
                }}
                onDelete={() => {
                  onDeleteResponseItem({
                    messageUUID: message.uuid,
                    responseID: response.id,
                  });
                  if (response.id === _) {
                    const fallbackResponseIndex = items.findLastIndex(
                      (otherResponse) => otherResponse.id !== response.id,
                    );
                    if (fallbackResponseIndex >= 0) {
                      const fallbackResponse = items[fallbackResponseIndex];
                      setActiveResponseID(fallbackResponse.id);
                      setId(fallbackResponse.id);
                      scrollToResponse(fallbackResponse.id);
                    } else {
                      setActiveResponseID(null);
                      setId(null);
                    }
                  }
                }}
                onClickSetPrimary={() => {
                  onSetPrimaryResponse({
                    messageUUID: message.uuid,
                    responseID: response.id,
                  });
                  setHasSearchMatchedResponseID(false);
                  setId(null);
                }}
                renderMessage={renderMessage}
                renderAvatar={renderAvatar}
                lookupPluginByCallParam={lookupPluginByCallParam}
                widenResponse={widenMultiResponse}
                setWidenResponse={setWidenMultiResponse}
                finalized={finalized}
                onReply={(event) => {
                  onResponseReplied({
                    responseID: response.id,
                    messageUUID: message.uuid,
                    replyContent: event,
                  });
                }}
                onShowResponseInfo={() => {
                  onShowResponseInfo(response);
                }}
                showMultiResponseInfo={showMultiResponseInfo}
                key={response.id}
              />
            ))}
          </Stack>
        </>
      ) : (
        <div>
          <ResponseDeltaMessageView
            contentWidth={contentWidth}
            response={response}
            deltaMessage={deltaMessage}
            loading={loading}
            renderMessage={renderMessage}
            renderAvatar={renderAvatar}
            showThinkingBlock={showThinkingBlock}
            lookupPluginByCallParam={lookupPluginByCallParam}
            showAvatar={true}
            key={response.id}
          />
          {response.error ? (
            <Stack
              style={{
                maxWidth: contentWidth,
              }}
              tone="error"
              textSize="sm"
              weight="medium"
              mt="4"
              mx="auto"
            >
              {response.error}
            </Stack>
          ) : null}
        </div>
      )}
    </div>
  );
}
