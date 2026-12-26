import { Box } from "../../../shared/ui/Box.jsx";
import { ResponseHeader } from "./ResponseHeader.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";

import { FinalizeInstructionDetails } from "../generation/FinalizeInstructionDetails.jsx";
import { MultiResponseReplyButton } from "./MultiResponseReplyButton.jsx";
import { InputQueue } from "../composer/InputQueue.jsx";

import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { StreamingResponse } from "./StreamingResponse.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

import { DeleteSection, ResponseErrorText } from "./ResponseItemElements.jsx";

export function ResponseItem({
  hiddenOnSmallScreens = false,
  isPrimary,
  isHighlighted,
  response,
  modelInfo,
  onClickSetPrimary,
  generator,
  muted,
  finalized = false,
  renderMessage,
  renderAvatar,
  showThinkingBlock,
  lookupPluginByCallParam,
  onDelete,
  onTitleClick,
  widenResponse,
  setWidenResponse = () => {},
  onReply,
  onShowResponseInfo,
  showMultiResponseInfo,
  readOnly = false,
}) {
  const { _ } = useLingui();
  const [deltaMessage, setDeltaMessage] = useState(null);
  const [loading, setLoading] = useState(!!generator && !generator.isClosed());
  const [inputQueue, setInputQueue] = useState([]);
  useEffect(() => {
    if (!generator || generator.isClosed()) {
      setLoading(false);
      setDeltaMessage(null);
      return;
    }
    const updateDeltaMessage = (deltaMessage) => {
      setDeltaMessage(deltaMessage);
    };
    const stopLoading = () => {
      setLoading(false);
      setDeltaMessage(null);
    };
    const updateInputQueue = (inputQueue) => {
      setInputQueue(inputQueue);
    };
    setLoading(true);
    generator.on("streamTextChunk", updateDeltaMessage);
    generator.on("closed", stopLoading);
    generator.on("queuedMessagesChanged", updateInputQueue);
    return () => {
      generator.off("streamTextChunk", updateDeltaMessage);
      generator.off("closed", stopLoading);
      generator.off("queuedMessagesChanged", updateInputQueue);
    };
  }, [generator, response]);
  return (
    <Stack
      data-element-id="multi-response-item"
      data-element-key={response.id}
      fullHeight
      className={hiddenOnSmallScreens ? "hidden sm:block" : undefined}
      id={"response-" + response.id}
    >
      <DeleteSection
        pySm="4"
        shadowSm="lg"
        borderWidthSm="base"
        wSm={widenResponse ? "800px" : "600px"}
        opacity={muted && !isHighlighted ? "half" : undefined}
        hoverOpacity={muted && !isHighlighted ? "100" : undefined}
        lineSm={isPrimary ? "green-500" : "gray-200 | gray-600"}
        isHighlighted={isHighlighted}
      >
        <ResponseHeader
          onTitleClick={onTitleClick}
          response={response}
          modelInfo={modelInfo}
          setWidenResponse={setWidenResponse}
          widenResponse={widenResponse}
          readOnly={readOnly}
          finalized={finalized}
          onClickSetPrimary={onClickSetPrimary}
          isPrimary={isPrimary}
          onDelete={onDelete}
          showMultiResponseInfo={showMultiResponseInfo}
          onShowResponseInfo={onShowResponseInfo}
        />
        <div data-element-id="multi-response-content">
          {response.combined ? (
            <FinalizeInstructionDetails prompt={response.finalizePrompt} />
          ) : null}
          <StreamingResponse
            activeResponse={response}
            deltaMessage={deltaMessage}
            loading={loading}
            renderMessage={renderMessage}
            renderAvatar={renderAvatar}
            showThinkingBlock={showThinkingBlock}
            lookupPluginByCallParam={lookupPluginByCallParam}
          />
          {response.error ? <ResponseErrorText>{response.error}</ResponseErrorText> : null}
        </div>
        {readOnly ? null : loading ? (
          <Stack mt="2">
            <ThemedButton
              className="h-[36px]"
              theme="red"
              onClick={() => generator?.stop()}
              data-element-id="multi-response-stop-button"
            >
              <Trans id="ygCKqB" /* Stop */ />
            </ThemedButton>
          </Stack>
        ) : (
          <MultiResponseReplyButton onSend={onReply} />
        )}
        {inputQueue?.length ? (
          <Box position="absolute" bottom="4" end="4">
            <InputQueue inputQueue={inputQueue} />
          </Box>
        ) : null}
      </DeleteSection>
    </Stack>
  );
}
