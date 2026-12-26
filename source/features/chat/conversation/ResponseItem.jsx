import { ResponseHeader } from "./ResponseHeader.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";

import { FinalizeInstructionDetails } from "../generation/FinalizeInstructionDetails.jsx";
import { MultiResponseReplyButton } from "./MultiResponseReplyButton.jsx";
import { InputQueue } from "../composer/InputQueue.jsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { StreamingResponse } from "./StreamingResponse.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

import { DeleteSection, ResponseErrorText } from "./ResponseItemElements.jsx";

export function ResponseItem({
  className,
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
      className={joinClassNames(className)}
      id={"response-" + response.id}
    >
      <DeleteSection
        className={joinClassNames(
          "sm:py-4 sm:shadow-lg sm:border",
          isHighlighted ? "sm:outline sm:outline-2 outline-blue-500" : "",
          widenResponse ? "sm:w-[800px]" : "sm:w-[600px]",
          muted && !isHighlighted ? "opacity-50 hover:opacity-100" : "",
          isPrimary ? "sm:border-green-500" : "sm:border-gray-200 sm:dark:border-gray-600",
        )}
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
          <div className="absolute bottom-4 end-4">
            <InputQueue inputQueue={inputQueue} />
          </div>
        ) : null}
      </DeleteSection>
    </Stack>
  );
}
