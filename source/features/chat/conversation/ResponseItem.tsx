import type { ModelResponseGenerator } from "../generation/ModelResponseGenerator.ts";
import type { ReactNode } from "react";
import { Box } from "../../../shared/ui/Box.tsx";
import { ResponseHeader } from "./ResponseHeader.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";

import { FinalizeInstructionDetails } from "../generation/FinalizeInstructionDetails.tsx";
import { MultiResponseReplyButton } from "./MultiResponseReplyButton.tsx";
import { InputQueue } from "../composer/InputQueue.tsx";

import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { StreamingResponse } from "./StreamingResponse.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";

import { DeleteSection, ResponseErrorText } from "./ResponseItemElements.tsx";
import type { Model, ModelBranch, Message } from "../../../shared/types";
import type { MouseEventHandler } from "react";

interface ResponseItemProps {
  hiddenOnSmallScreens?: boolean;
  isPrimary: boolean;
  isHighlighted: boolean;
  response: ModelBranch;
  modelInfo: Model;
  onClickSetPrimary: MouseEventHandler<HTMLButtonElement>;
  generator: ModelResponseGenerator;
  muted: boolean | string | null | undefined;
  finalized?: boolean;
  renderMessage: (value: {
    message: Message;
    responseID: string;
    renderOnly: boolean;
    suppressAvatar: boolean;
    showAvatar?: boolean;
  }) => ReactNode;
  renderAvatar: (message: boolean | { model: string | null | undefined }) => ReactNode;
  showThinkingBlock: boolean;
  lookupPluginByCallParam: (call: any) => void;
  onDelete: () => void;
  onTitleClick: MouseEventHandler<HTMLButtonElement>;
  widenResponse: boolean;
  setWidenResponse?: (nextStateOrUpdater: boolean) => void;
  onReply: (value: string) => void;
  onShowResponseInfo: MouseEventHandler<HTMLButtonElement>;
  showMultiResponseInfo: boolean | undefined;
  readOnly?: boolean;
}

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
}: ResponseItemProps) {
  const { _ } = useLingui();
  const [deltaMessage, setDeltaMessage] = useState<any>(null);
  const [loading, setLoading] = useState(!!generator && !generator.isClosed());
  const [inputQueue, setInputQueue] = useState<any>([]);
  useEffect(() => {
    if (!generator || generator.isClosed()) {
      setLoading(false);
      setDeltaMessage(null);
      return;
    }
    const updateDeltaMessage = (deltaMessage: any) => {
      setDeltaMessage(deltaMessage);
    };
    const stopLoading = () => {
      setLoading(false);
      setDeltaMessage(null);
    };
    const updateInputQueue = (inputQueue: any) => {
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
