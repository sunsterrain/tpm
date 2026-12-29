import type { Model } from "../../../shared/types";
import type { ReactNode } from "react";
import { Box } from "../../../shared/ui/Box.tsx";
import { PickResponseHint } from "./PickResponseHint.tsx";
import { ResponseScrollButtons } from "./ResponseScrollButtons.tsx";
import { AddModelResponsePopover } from "./AddModelResponsePopover.tsx";
import { ResponsePicker } from "./ResponsePicker.tsx";
import { ResponseTab } from "./ResponseTab.tsx";

import { useWidenMultiResponse, useContentWidth } from "../../settings/appearancePreferences.ts";

import { DEFAULT_CONTENT_WIDTH } from "../../../shared/constants/ApplicationConstants.ts";
import { useLingui } from "@lingui/react";

import { useMemo, useState } from "react";

import { ResponseItem } from "./ResponseItem.tsx";
import { StreamingResponse } from "./StreamingResponse.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";

import {
  GroupErrorText,
  ResponseColumns,
  ResponseTabList,
  StickyResponseTabs,
} from "./MultiResponseGroupElements.tsx";
import { useResponseScrolling } from "./useResponseScrolling.ts";
import type { Message, ModelBranch } from "../../../shared/types";

interface MultiResponseGroupProps {
  getModelInfo: (defaultModel: string) => any;
  lookupPluginByCallParam: (call: { function: { name: string; arguments: string } }) => void;
  onSetPrimaryResponse?: (value: { messageUUID: string; responseID: string }) => void;
  onDeleteResponseItem?: (value: { messageUUID: string; responseID: string }) => void;
  message: Message;
  getGenerator?: (id: string | any[]) => any;
  onAddFinalizeResponseClicked?: (value: {
    messageUUID: string;
    modelID: string | null | undefined;
    finalizePrompt: any;
  }) => any;
  onAddNewResponseClicked?: (value: {
    messageUUID: string;
    modelID: string | null | undefined;
  }) => any;
  availableModels?: Model[];
  showModelSelection?: boolean;
  onResponseReplied?: (value: {
    responseID: string;
    messageUUID: string;
    replyContent: string;
  }) => void;
  onShowResponseInfo?: (response: ModelBranch) => void;
  showMultiResponseInfo?: boolean;
  isLastMessageInThread?: boolean;
  renderMessage: any;
  renderAvatar: (
    message: { model: string | null | undefined } | boolean,
    iconUrl?: boolean,
  ) => ReactNode;
  showThinkingBlock: boolean;
  searchMatchedResponseID?: boolean;
  readOnly?: boolean;
}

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
}: MultiResponseGroupProps) {
  const { _: translate } = useLingui();
  const [widenMultiResponse, setWidenMultiResponse] = useWidenMultiResponse(false);
  const [contentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH);
  const responses = useMemo(() => (message.responses || []).filter(Boolean), [message.responses]);
  const [activeResponseID, setActiveResponseID] = useState(
    searchMatchedResponseID || message.primaryResponseID || responses[0]?.id,
  );
  const [showsAllResponses, setShowsAllResponses] = useState(
    !!searchMatchedResponseID || !message.primaryResponseID,
  );
  const [highlightedResponseID, setHighlightedResponseID] = useState<string | null>(null);
  const [streamingResponses, setStreamingResponses] = useState<Record<string, any>>({});
  const selectedIndex = useMemo(
    () => responses.findIndex((response) => response.id === activeResponseID),
    [responses, activeResponseID],
  );
  const primaryResponse = responses.find((response) => response.id === message.primaryResponseID);
  const generator = useMemo(
    () => (!readOnly && primaryResponse ? getGenerator!(primaryResponse.id) : null),
    [primaryResponse, getGenerator, readOnly],
  );
  const [deltaMessage, setDeltaMessage] = useState<any>(null);
  const [loading, setLoading] = useState(!!generator && !generator.isClosed());
  const hasCombinedResponse = useMemo(
    () => responses.some((response) => response.combined),
    [responses],
  );
  const { divRef, scrollToResponse } = useResponseScrolling({
    message,
    readOnly,
    responses,
    getGenerator: getGenerator as any,
    setStreamingResponses,
    generator,
    setLoading,
    setDeltaMessage,
    showsAllResponses,
    setShowsAllResponses,
    searchMatchedResponseID,
    setHighlightedResponseID,
    setActiveResponseID,
    activeResponseID,
  });
  const modelInfoByResponse = Object.fromEntries(
    responses.map((response) => [
      response.id,
      response.modelInfo ||
        getModelInfo(response.model) || {
          title: response.model,
        },
    ]),
  );
  if (!responses.length) return null;
  const activeResponse =
    primaryResponse ||
    responses.find((response) => response.id === activeResponseID) ||
    responses[0];
  const showResponse = (responseID: string) => {
    setActiveResponseID(responseID);
    setHighlightedResponseID(responseID);
    scrollToResponse(responseID);
  };
  const deleteResponse = (response: ModelBranch) => {
    onDeleteResponseItem!({ messageUUID: message.uuid, responseID: response.id });
    if (response.id !== activeResponseID) return;
    const fallbackResponse = responses.findLast(
      (otherResponse) => otherResponse.id !== response.id,
    );
    if (fallbackResponse) {
      showResponse(fallbackResponse.id);
    } else {
      setActiveResponseID(null as any);
      setHighlightedResponseID(null);
    }
  };
  const pickAsPrimary = (response: ModelBranch) => {
    onSetPrimaryResponse!({ messageUUID: message.uuid, responseID: response.id });
    setShowsAllResponses(false);
    setHighlightedResponseID(null);
  };
  return (
    <Box
      data-element-id="multi-response-group"
      data-element-key={message.uuid}
      opacity={message.contextClearedAt ? "half" : undefined}
      hoverOpacity={message.contextClearedAt ? "100" : undefined}
    >
      <Stack
        mb="2"
        mt="2"
        mx="auto"
        style={{
          maxWidth: contentWidth,
        }}
      >
        <ResponsePicker
          showsAllResponses={showsAllResponses}
          setShowsAllResponses={setShowsAllResponses}
          readOnly={readOnly}
          primaryResponse={primaryResponse}
          message={message}
          isLastMessageInThread={isLastMessageInThread}
          onSetPrimaryResponse={onSetPrimaryResponse}
          responses={responses}
          modelInfoByResponse={modelInfoByResponse}
        />
      </Stack>
      {showsAllResponses ? (
        <>
          <StickyResponseTabs
            style={{
              maxWidth: contentWidth,
            }}
          >
            <ResponseTabList>
              {responses.map((response) => (
                <ResponseTab
                  key={response.id}
                  response={response}
                  modelInfoByResponse={modelInfoByResponse}
                  onShow={showResponse}
                  activeResponseID={activeResponseID}
                  message={message}
                  streamingResponses={streamingResponses}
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
                  setShowsAllResponses={setShowsAllResponses}
                />
              ) : null}
            </ResponseTabList>
          </StickyResponseTabs>
          {readOnly || message.primaryResponseID ? null : (
            <PickResponseHint responseCount={responses.length} maxWidth={contentWidth} />
          )}
          {responses.length > 1 ? (
            <ResponseScrollButtons
              responses={responses}
              activeResponseIndex={selectedIndex}
              onShow={showResponse}
            />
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
                hiddenOnSmallScreens={response.id !== activeResponseID}
                response={response}
                showThinkingBlock={showThinkingBlock}
                readOnly={readOnly}
                muted={
                  !readOnly &&
                  message.primaryResponseID &&
                  message.primaryResponseID !== response.id
                }
                modelInfo={modelInfoByResponse[response.id]}
                generator={readOnly ? null : getGenerator!(response.id)}
                isPrimary={response.id === primaryResponse?.id}
                isHighlighted={highlightedResponseID === response.id}
                onTitleClick={() => {
                  setActiveResponseID(response.id);
                  setHighlightedResponseID(null);
                  scrollToResponse(response.id);
                }}
                onDelete={() => deleteResponse(response)}
                onClickSetPrimary={() => pickAsPrimary(response)}
                renderMessage={renderMessage}
                renderAvatar={renderAvatar}
                lookupPluginByCallParam={lookupPluginByCallParam}
                widenResponse={widenMultiResponse}
                setWidenResponse={setWidenMultiResponse}
                finalized={hasCombinedResponse}
                onReply={(replyContent) => {
                  onResponseReplied!({
                    responseID: response.id,
                    messageUUID: message.uuid,
                    replyContent,
                  });
                }}
                onShowResponseInfo={() => onShowResponseInfo!(response)}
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
    </Box>
  );
}
