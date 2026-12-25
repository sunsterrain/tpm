import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.jsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.jsx";
import {
  useWidenMultiResponse,
  useContentWidth,
} from "../../settings/appearancePreferences.js";
import { PlusIcon } from "../../../services/storage/ChatStorage.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { DEFAULT_CONTENT_WIDTH } from "../../../shared/constants/ApplicationConstants.js";
import { useLingui, Trans } from "@lingui/react";
import { Popover } from "@headlessui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ModelSearchInput } from "../../models/ModelSearchInput.jsx";
import { FinalizeResponseResetPromptButton } from "../generation/FinalizeResponseResetPromptButton.jsx";
import { ResponseItem } from "./ResponseItem.jsx";
import { StreamingResponse } from "./StreamingResponse.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { RedCornerDot } from "../../../shared/ui/common/RedCornerDot.jsx";
import { AddResponseCard } from "../../../shared/ui/menus/AddResponseCard.jsx";
import { AddResponseTrigger } from "../../../shared/ui/buttons/AddResponseTrigger.jsx";
import { CornerModelIcon } from "../../../shared/ui/text/CornerModelIcon.jsx";
import { FloatingArrowButton } from "../../../shared/ui/buttons/FloatingArrowButton.jsx";
import { ResponseIconBadge } from "../../../shared/ui/text/ResponseIconBadge.jsx";
import {
  AddModelTile,
  GroupErrorText,
  InfoCircleIconSection,
  MultiResponseInfoIcon,
  MultiResponseSelectModeButton,
  MultiResponseTab,
  ResponseColumns,
  ResponseScrollControls,
  ResponseTabList,
  StickyResponseTabs,
  UnreadResponseDot,
} from "./MultiResponseGroupElements.jsx";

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
  const generator = useMemo(
    () => (!readOnly && found ? getGenerator(found.id) : null),
    [found, getGenerator, readOnly],
  );
  const [deltaMessage, setDeltaMessage] = useState(null);
  const [loading, setLoading] = useState(!!generator && !generator.isClosed());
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
    if (!generator || generator.isClosed()) {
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
    generator.on("streamTextChunk", handleStreamChunk);
    generator.on("closed", handleStreamClosed);
    return () => {
      generator.off("streamTextChunk", handleStreamChunk);
      generator.off("closed", handleStreamClosed);
    };
  }, [generator]);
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
      const elementById = document.getElementById("response-" + id);
      if (!(elementById && elementById.getClientRects().length > 0)) {
        if (attemptsLeft > 0) {
          requestAnimationFrame(() => tryScroll(attemptsLeft - 1));
        }
        return;
      }
      if (divRef.current) {
        isAutoScrollingRef.current = true;
        const amount = elementById.offsetLeft - divRef.current.offsetLeft;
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
        const elements = elementById.querySelectorAll(
          '[data-element-id="response-block"][data-message-role="user"]',
        );
        const lastContentElement = elements[elements.length - 1];
        const contentElement =
          elementById.querySelector(
            '[data-element-id="multi-response-content"]',
          ) || elementById;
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
        const elementById = document.getElementById("response-" + item.id);
        if (elementById) {
          const rect = elementById.getBoundingClientRect();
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
        <MultiResponseSelectModeButton
          data-element-id="multi-response-select-mode-button"
          type="button"
          aria-expanded={hasSearchMatchedResponseID}
          onClick={() => {
            const hasNoSearchMatchedResponseID = !hasSearchMatchedResponseID;
            setHasSearchMatchedResponseID(hasNoSearchMatchedResponseID);
            if (!readOnly) {
              if (hasNoSearchMatchedResponseID || found) {
                if (
                  hasNoSearchMatchedResponseID &&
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
                    <ResponseIconBadge box="4">
                      <ArrowRightFromFrameIcon className="w-3 h-3" />
                    </ResponseIconBadge>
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
        </MultiResponseSelectModeButton>
      </Stack>
      {hasSearchMatchedResponseID ? (
        <>
          <StickyResponseTabs
            style={{
              maxWidth: contentWidth,
            }}
          >
            <ResponseTabList>
              {items.map((item) => (
                <MultiResponseTab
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
                      <ResponseIconBadge>
                        <ArrowRightFromFrameIcon />
                        <CornerModelIcon>
                          <ModelAndProviderIcons
                            model={item.model}
                            size="extra-small"
                            defaultURL={modelInfoByResponse[item.id]?.iconUrl}
                          />
                        </CornerModelIcon>
                      </ResponseIconBadge>
                    ) : (
                      <ModelAndProviderIcons
                        model={item.model}
                        size="rounded-small"
                        defaultURL={modelInfoByResponse[item.id]?.iconUrl}
                      />
                    )}
                    {item.error ? <RedCornerDot /> : null}
                    {expandedResponses[item.id] ? <UnreadResponseDot /> : null}
                  </Text>
                </MultiResponseTab>
              ))}
              {!readOnly && showModelSelection ? (
                <AddModelTile>
                  {availableModels.length ? (
                    <Popover className="relative">
                      {({ open, close }) => (
                        <>
                          <AddResponseTrigger
                            data-element-id="multi-response-add-model-button"
                            data-tooltip-id="global"
                            data-tooltip-content={translate({
                              id: "0eL7n8" /* Add a response from a new model */,
                            })}
                            fill={open ? "grayDeep" : undefined}
                            hoverFill={open ? undefined : "gray"}
                          >
                            <PlusIcon />
                          </AddResponseTrigger>
                          <AddResponseCard
                            data-element-id="multi-response-add-model-panel"
                            anchor="bottom"
                            padding="2"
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
                          </AddResponseCard>
                        </>
                      )}
                    </Popover>
                  ) : null}
                  {finalized ? null : (
                    <Popover className="relative">
                      {({ close, open }) => (
                        <>
                          <AddResponseTrigger
                            data-element-id="multi-response-add-finalize-button"
                            data-tooltip-id="global"
                            data-tooltip-content={translate({
                              id: "sXf8fi" /* Add a finalize response that combine all existing responses */,
                            })}
                            fill={open ? "grayDeep" : undefined}
                            hoverFill={open ? undefined : "gray"}
                          >
                            <ArrowRightFromFrameIcon />
                          </AddResponseTrigger>
                          <AddResponseCard
                            data-element-id="multi-response-add-finalize-panel"
                            anchor="bottom"
                            padding="4"
                            width="screen"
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
                          </AddResponseCard>
                        </>
                      )}
                    </Popover>
                  )}
                </AddModelTile>
              ) : null}
            </ResponseTabList>
          </StickyResponseTabs>
          {readOnly || message.primaryResponseID ? null : (
            <div
              className={joinClassNames("z-[5] mx-auto")}
              style={{
                maxWidth: contentWidth,
              }}
            >
              <InfoCircleIconSection>
                <MultiResponseInfoIcon />
                <Trans
                  id="HHtxz6"
                  /* Pick a primary response or continue the chat in parallel with {0} models. */ values={{
                    0: items.length,
                  }}
                />
              </InfoCircleIconSection>
            </div>
          )}
          {items.length > 1 ? (
            <ResponseScrollControls>
              {matches ? (
                <FloatingArrowButton
                  data-element-id="multi-response-previous-button"
                  onClick={() => {
                    if (matches) {
                      const item = items[handleFindIndex - 1];
                      setActiveResponseID(item.id);
                      setId(item.id);
                      scrollToResponse(item.id);
                    }
                  }}
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "mll8XW" /* Previous response */,
                  })}
                >
                  <ChevronLeftIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </FloatingArrowButton>
              ) : (
                <div />
              )}
              {matches2 ? (
                <FloatingArrowButton
                  data-element-id="multi-response-next-button"
                  onClick={() => {
                    if (matches2) {
                      const item = items[handleFindIndex + 1];
                      setActiveResponseID(item.id);
                      setId(item.id);
                      scrollToResponse(item.id);
                    }
                  }}
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "13MqoW" /* Next response */,
                  })}
                >
                  <ChevronRightIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </FloatingArrowButton>
              ) : (
                <div />
              )}
            </ResponseScrollControls>
          ) : null}
          <ResponseColumns
            ref={divRef}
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
          </ResponseColumns>
        </>
      ) : (
        <div>
          <StreamingResponse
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
            <GroupErrorText
              style={{
                maxWidth: contentWidth,
              }}
            >
              {response.error}
            </GroupErrorText>
          ) : null}
        </div>
      )}
    </div>
  );
}
