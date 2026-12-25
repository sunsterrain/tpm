import { ThemedButton } from "../ui/ThemedButton.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import {
  ArrowRightFromFrameIcon,
  NarrowResponseIcon,
  WidenResponseIcon,
  FinalizeInstructionDetails,
  MultiResponseReplyButton,
  InputQueue,
} from "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { ResponseDeltaMessageView } from "./ResponseDeltaMessageView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { RedCornerDot } from "../components/common/RedCornerDot.jsx";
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
      <Stack
        fullWidth
        position="relative"
        rounded="3xl"
        pxSm="6"
        fullHeight
        shrinkNone
        transition="all"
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
          <IconButton
            data-element-id="multi-response-title-button"
            onClick={onTitleClick}
            layout="row"
            gap="2"
            className="hover:bg-gray-100"
            rounded="lg"
            transition="colors"
            extraClassName="active:bg-gray-200 dark:hover:bg-white/10"
          >
            <Text position="relative">
              {response.combined ? (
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
                      model={response.model}
                      size="extra-small"
                      defaultURL={modelInfo?.iconUrl}
                    />
                  </span>
                </Text>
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
          </IconButton>
          <Row justify="end" gap="1">
            <IconButton
              data-element-id="multi-response-width-button"
              onClick={() => setWidenResponse(!widenResponse)}
              rounded="md"
              layout="rowCenter"
              transition="colors"
              padding="iconLg"
              box="9"
              hoverFill="blackGlass"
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
            </IconButton>
            {readOnly || finalized ? null : (
              <IconButton
                data-element-id="multi-response-set-primary-button"
                onClick={onClickSetPrimary}
                rounded="md"
                layout="rowCenter"
                transition="colors"
                padding="iconLg"
                box="9"
                hoverFill="blackGlass"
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
              </IconButton>
            )}
            {readOnly ? null : (
              <ConfirmationButton
                data-element-id="multi-response-delete-button"
                onConfirmed={() => onDelete(response.id)}
                confirmText={() => (
                  <Text
                    tone="error"
                    underlineOnHover
                    weight="semibold"
                    scale="sm"
                  >
                    <Trans id="go7MC4" /* Delete? */ />
                  </Text>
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
              <IconButton
                data-element-id="multi-response-info-button"
                onClick={onShowResponseInfo}
                hoverFill="blackGlass"
                className="dark:hover:text-white/80"
                rounded="md"
                padding="iconLg"
                transition="colors"
                box="9"
                layout="rowCenter"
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
              </IconButton>
            ) : null}
          </Row>
        </SplitRow>
        <div data-element-id="multi-response-content">
          {response.combined ? (
            <FinalizeInstructionDetails prompt={response.finalizePrompt} />
          ) : null}
          <ResponseDeltaMessageView
            response={response}
            deltaMessage={deltaMessage}
            loading={loading}
            renderMessage={renderMessage}
            renderAvatar={renderAvatar}
            showThinkingBlock={showThinkingBlock}
            lookupPluginByCallParam={lookupPluginByCallParam}
          />
          {response.error ? (
            <Stack tone="error" textSize="sm" weight="medium" mt="2">
              {response.error}
            </Stack>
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
      </Stack>
    </Stack>
  );
}
