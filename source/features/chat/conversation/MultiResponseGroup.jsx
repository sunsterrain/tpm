import { AddModelResponsePopover } from "./AddModelResponsePopover.jsx";
import { ResponsePicker } from "./ResponsePicker.jsx";
import { ResponseTab } from "./ResponseTab.jsx";
import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.jsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";

import { useWidenMultiResponse, useContentWidth } from "../../settings/appearancePreferences.js";

import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { DEFAULT_CONTENT_WIDTH } from "../../../shared/constants/ApplicationConstants.js";
import { useLingui, Trans } from "@lingui/react";

import { useMemo, useState } from "react";

import { ResponseItem } from "./ResponseItem.jsx";
import { StreamingResponse } from "./StreamingResponse.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

import { FloatingArrowButton } from "../ui/FloatingArrowButton.jsx";

import {
  GroupErrorText,
  InfoCircleIconSection,
  MultiResponseInfoIcon,
  ResponseColumns,
  ResponseScrollControls,
  ResponseTabList,
  StickyResponseTabs,
} from "./MultiResponseGroupElements.jsx";
import { useResponseScrolling } from "./useResponseScrolling.js";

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
  const [widenMultiResponse, setWidenMultiResponse] = useWidenMultiResponse(false);
  const [contentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH);
  const responses = useMemo(() => (message.responses || []).filter(Boolean), [message.responses]);
  const [activeResponseID, setActiveResponseID] = useState(
    searchMatchedResponseID || message.primaryResponseID || responses[0]?.id,
  );
  const [hasSearchMatchedResponseID, setHasSearchMatchedResponseID] = useState(
    !!searchMatchedResponseID || !message.primaryResponseID,
  );
  const [highlightedResponseID, setHighlightedResponseID] = useState(null);
  const [expandedResponses, setExpandedResponses] = useState({});
  const selectedIndex = useMemo(
    () => responses.findIndex((item) => item.id === activeResponseID),
    [responses, activeResponseID],
  );
  const hasPrevious = selectedIndex > 0;
  const hasNext = selectedIndex < responses.length - 1;
  const primaryResponse = responses.find((item) => item.id === message.primaryResponseID);
  const generator = useMemo(
    () => (!readOnly && primaryResponse ? getGenerator(primaryResponse.id) : null),
    [primaryResponse, getGenerator, readOnly],
  );
  const [deltaMessage, setDeltaMessage] = useState(null);
  const [loading, setLoading] = useState(!!generator && !generator.isClosed());
  const hasCombinedResponse = useMemo(() => responses.some((item) => item.combined), [responses]);
  const { divRef, scrollToResponse } = useResponseScrolling({
    message,
    readOnly,
    responses,
    getGenerator,
    setExpandedResponses,
    generator,
    setLoading,
    setDeltaMessage,
    hasSearchMatchedResponseID,
    setHasSearchMatchedResponseID,
    searchMatchedResponseID,
    setHighlightedResponseID,
    setActiveResponseID,
    activeResponseID,
  });
  const modelInfoByResponse = Object.fromEntries(
    responses.map((item) => [
      item.id,
      item.modelInfo ||
        getModelInfo(item.model) || {
          title: item.model,
        },
    ]),
  );
  if (!responses.length) return null;
  const activeResponse =
    primaryResponse || responses.find((item) => item.id === activeResponseID) || responses[0];
  return (
    <div
      data-element-id="multi-response-group"
      data-element-key={message.uuid}
      className={joinClassNames(message.contextClearedAt ? "opacity-50 hover:opacity-100" : "")}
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
        <ResponsePicker
          hasSearchMatchedResponseID={hasSearchMatchedResponseID}
          setHasSearchMatchedResponseID={setHasSearchMatchedResponseID}
          readOnly={readOnly}
          found={primaryResponse}
          message={message}
          isLastMessageInThread={isLastMessageInThread}
          onSetPrimaryResponse={onSetPrimaryResponse}
          responses={responses}
          modelInfoByResponse={modelInfoByResponse}
        />
      </Stack>
      {hasSearchMatchedResponseID ? (
        <>
          <StickyResponseTabs
            style={{
              maxWidth: contentWidth,
            }}
          >
            <ResponseTabList>
              {responses.map((item) => (
                <ResponseTab
                  key={item.id}
                  item={item}
                  modelInfoByResponse={modelInfoByResponse}
                  setActiveResponseID={setActiveResponseID}
                  setId={setHighlightedResponseID}
                  scrollToResponse={scrollToResponse}
                  activeResponseID={activeResponseID}
                  message={message}
                  expandedResponses={expandedResponses}
                />
              ))}
              {!readOnly && showModelSelection ? (
                <AddModelResponsePopover
                  availableModels={availableModels}
                  onAddNewResponseClicked={onAddNewResponseClicked}
                  message={message}
                  setActiveResponseID={setActiveResponseID}
                  setLoading={setLoading}
                  scrollToResponse={scrollToResponse}
                  setHighlightedResponseID={setHighlightedResponseID}
                  hasCombinedResponse={hasCombinedResponse}
                  onAddFinalizeResponseClicked={onAddFinalizeResponseClicked}
                  setHasSearchMatchedResponseID={setHasSearchMatchedResponseID}
                />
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
                    0: responses.length,
                  }}
                />
              </InfoCircleIconSection>
            </div>
          )}
          {responses.length > 1 ? (
            <ResponseScrollControls>
              {hasPrevious ? (
                <FloatingArrowButton
                  data-element-id="multi-response-previous-button"
                  onClick={() => {
                    if (hasPrevious) {
                      const item = responses[selectedIndex - 1];
                      setActiveResponseID(item.id);
                      setHighlightedResponseID(item.id);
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
              {hasNext ? (
                <FloatingArrowButton
                  data-element-id="multi-response-next-button"
                  onClick={() => {
                    if (hasNext) {
                      const item = responses[selectedIndex + 1];
                      setActiveResponseID(item.id);
                      setHighlightedResponseID(item.id);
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
            {responses.map((response) => (
              <ResponseItem
                className={response.id === activeResponseID ? "" : "hidden sm:block"}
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
                isPrimary={response.id === primaryResponse?.id}
                isHighlighted={highlightedResponseID === response.id}
                onTitleClick={() => {
                  setActiveResponseID(response.id);
                  setHighlightedResponseID(null);
                  scrollToResponse(response.id);
                }}
                onDelete={() => {
                  onDeleteResponseItem({
                    messageUUID: message.uuid,
                    responseID: response.id,
                  });
                  if (response.id === activeResponseID) {
                    const fallbackResponseIndex = responses.findLastIndex(
                      (otherResponse) => otherResponse.id !== response.id,
                    );
                    if (fallbackResponseIndex >= 0) {
                      const fallbackResponse = responses[fallbackResponseIndex];
                      setActiveResponseID(fallbackResponse.id);
                      setHighlightedResponseID(fallbackResponse.id);
                      scrollToResponse(fallbackResponse.id);
                    } else {
                      setActiveResponseID(null);
                      setHighlightedResponseID(null);
                    }
                  }
                }}
                onClickSetPrimary={() => {
                  onSetPrimaryResponse({
                    messageUUID: message.uuid,
                    responseID: response.id,
                  });
                  setHasSearchMatchedResponseID(false);
                  setHighlightedResponseID(null);
                }}
                renderMessage={renderMessage}
                renderAvatar={renderAvatar}
                lookupPluginByCallParam={lookupPluginByCallParam}
                widenResponse={widenMultiResponse}
                setWidenResponse={setWidenMultiResponse}
                finalized={hasCombinedResponse}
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
            activeResponse={activeResponse}
            deltaMessage={deltaMessage}
            loading={loading}
            renderMessage={renderMessage}
            renderAvatar={renderAvatar}
            showThinkingBlock={showThinkingBlock}
            lookupPluginByCallParam={lookupPluginByCallParam}
            showAvatar={true}
            key={activeResponse.id}
          />
          {activeResponse.error ? (
            <GroupErrorText
              style={{
                maxWidth: contentWidth,
              }}
            >
              {activeResponse.error}
            </GroupErrorText>
          ) : null}
        </div>
      )}
    </div>
  );
}
