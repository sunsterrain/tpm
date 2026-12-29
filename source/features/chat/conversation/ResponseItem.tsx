import {
  type ComponentProps,
  type ReactNode,
  type MouseEventHandler,
  useEffect,
  useState,
} from "react";

import type { ModelResponseGenerator } from "../generation/ModelResponseGenerator.ts";

import { ResponseHeader } from "./ResponseHeader.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";

import { FinalizeInstructionDetails } from "../generation/FinalizeInstructionDetails.tsx";
import { MultiResponseReplyButton } from "./MultiResponseReplyButton.tsx";
import { InputQueue } from "../composer/InputQueue.tsx";

import { useLingui, Trans } from "@lingui/react";
import { StreamingResponse } from "./StreamingResponse.tsx";

import type { Model, ModelBranch, Message } from "../../../shared/types";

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
  const { _: translate } = useLingui();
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
    <div
      data-element-id="multi-response-item"
      data-element-key={response.id}
      className={`h-full ${hiddenOnSmallScreens ? "hidden sm:block" : ""}`}
      id={"response-" + response.id}
    >
      <DeleteSection
        className={`sm:py-4 sm:shadow-lg sm:border ${widenResponse ? "sm:w-[800px]" : "sm:w-[600px]"} ${muted && !isHighlighted ? "opacity-50" : ""} ${muted && !isHighlighted ? "hover:opacity-100" : ""} ${isPrimary ? "sm:border-green-500" : "sm:border-gray-200 sm:dark:border-gray-600"}`}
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
          {response.error ? (
            <div className="text-red-500 text-sm font-medium mt-2">{response.error}</div>
          ) : null}
        </div>
        {readOnly ? null : loading ? (
          <div className="mt-2">
            <ThemedButton
              className="h-[36px]"
              theme="red"
              onClick={() => generator?.stop()}
              data-element-id="multi-response-stop-button"
            >
              <Trans id="Stop" />
            </ThemedButton>
          </div>
        ) : (
          <MultiResponseReplyButton onSend={onReply} />
        )}
        {inputQueue?.length ? (
          <div className="absolute bottom-4 end-4">
            <InputQueue inputQueue={inputQueue} />
          </div>
        ) : null}
      </DeleteSection>
    </div>
  );
}

function DeleteSection({
  isHighlighted,
  className,
  ...props
}: Omit<ComponentProps<"div">, "isHighlighted"> & { isHighlighted: boolean }) {
  return (
    <div
      className={`w-full relative rounded-3xl sm:px-6 h-full flex-shrink-0 transition-all ${isHighlighted ? "sm:outline sm:outline-2 outline-blue-500" : ""} ${className ?? ""}`}
      {...props}
    />
  );
}
