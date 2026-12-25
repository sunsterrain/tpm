import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.jsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { SidebarIconButton } from "../../../shared/ui/SidebarIconButton.jsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.jsx";
import { NarrowResponseIcon } from "./NarrowResponseIcon.jsx";
import { WidenResponseIcon } from "./WidenResponseIcon.jsx";
import { FinalizeInstructionDetails } from "../generation/FinalizeInstructionDetails.jsx";
import { MultiResponseReplyButton } from "./MultiResponseReplyButton.jsx";
import { InputQueue } from "../composer/InputQueue.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { StreamingResponse } from "./StreamingResponse.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { RedCornerDot } from "../../../shared/ui/common/RedCornerDot.jsx";
import { CornerModelIcon } from "../../../shared/ui/text/CornerModelIcon.jsx";
import { ResponseIconBadge } from "../../../shared/ui/text/ResponseIconBadge.jsx";
import { ResponseToolButton } from "../../../shared/ui/icons/ResponseToolButton.jsx";
import {
  DeleteSection,
  DeleteText,
  MultiResponseTitle,
  ResponseErrorText,
} from "./ResponseItemElements.jsx";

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
          isPrimary
            ? "sm:border-green-500"
            : "sm:border-gray-200 sm:dark:border-gray-600",
        )}
      >
        <SplitRow mb="2">
          <MultiResponseTitle
            data-element-id="multi-response-title-button"
            onClick={onTitleClick}
          >
            <Text position="relative">
              {response.combined ? (
                <ResponseIconBadge>
                  <ArrowRightFromFrameIcon />
                  <CornerModelIcon>
                    <ModelAndProviderIcons
                      model={response.model}
                      size="extra-small"
                      defaultURL={modelInfo?.iconUrl}
                    />
                  </CornerModelIcon>
                </ResponseIconBadge>
              ) : (
                <ModelAndProviderIcons
                  model={response.model}
                  size="rounded-small"
                  defaultURL={modelInfo?.iconUrl}
                />
              )}
              {response.error ? <RedCornerDot /> : null}
            </Text>
            <Text tone="captionGray" weight="semibold" scale="xs">
              {response.combined
                ? _({
                    id: "C5ATQG" /* Finalized response */,
                  })
                : modelInfo?.title}
            </Text>
          </MultiResponseTitle>
          <Row justify="end" gap="1">
            <ResponseToolButton
              data-element-id="multi-response-width-button"
              onClick={() => setWidenResponse(!widenResponse)}
              tone="grayFaint"
              className="dark:hover:text-white/80 hover:text-gray-500"
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "GIuupZ" /* Adjust width */,
              })}
            >
              {widenResponse ? (
                <NarrowResponseIcon className="w-5 h-5" />
              ) : (
                <WidenResponseIcon className="w-5 h-5" />
              )}
            </ResponseToolButton>
            {readOnly || finalized ? null : (
              <ResponseToolButton
                data-element-id="multi-response-set-primary-button"
                onClick={onClickSetPrimary}
                className={joinClassNames(
                  "dark:hover:text-white/80",
                  isPrimary
                    ? "text-green-500"
                    : "text-gray-400 hover:text-gray-500 ",
                )}
                data-tooltip-id="global"
                data-tooltip-content={_(
                  isPrimary
                    ? {
                        id: "Td1yRL" /* Current primary response */,
                      }
                    : {
                        id: "IihslU" /* Set as primary response */,
                      },
                )}
              >
                {isPrimary ? (
                  <SidebarIconButton className="w-5 h-5" />
                ) : (
                  <CheckIcon className="w-5 h-5" />
                )}
              </ResponseToolButton>
            )}
            {readOnly ? null : (
              <ConfirmationButton
                data-element-id="multi-response-delete-button"
                onConfirmed={() => onDelete(response.id)}
                confirmText={() => (
                  <DeleteText>
                    <Trans id="go7MC4" /* Delete? */ />
                  </DeleteText>
                )}
                layout="rowCenter"
                hoverFill="blackGlass"
                rounded="md"
                transition="colors"
                padding="chip"
                tone="grayFaint"
                h="9"
                className="hover:text-gray-500 dark:hover:text-white/80"
                data-tooltip-id="global"
                data-tooltip-content={_({
                  id: "BMEj6I" /* Delete this response */,
                })}
              >
                <TrashIcon className="w-5 h-5" />
              </ConfirmationButton>
            )}
            {!readOnly && showMultiResponseInfo ? (
              <ResponseToolButton
                data-element-id="multi-response-info-button"
                onClick={onShowResponseInfo}
                className="dark:hover:text-white/80"
                extraClassName="text-gray-400 hover:text-gray-500"
                data-tooltip-id="global"
                data-tooltip-content={_({
                  id: "ZCKc3z" /* About this response */,
                })}
                aria-label={_({
                  id: "ZCKc3z" /* About this response */,
                })}
              >
                <InfoCircleIcon className="w-5 h-5" />
              </ResponseToolButton>
            ) : null}
          </Row>
        </SplitRow>
        <div data-element-id="multi-response-content">
          {response.combined ? (
            <FinalizeInstructionDetails prompt={response.finalizePrompt} />
          ) : null}
          <StreamingResponse
            response={response}
            deltaMessage={deltaMessage}
            loading={loading}
            renderMessage={renderMessage}
            renderAvatar={renderAvatar}
            showThinkingBlock={showThinkingBlock}
            lookupPluginByCallParam={lookupPluginByCallParam}
          />
          {response.error ? (
            <ResponseErrorText>{response.error}</ResponseErrorText>
          ) : null}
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
