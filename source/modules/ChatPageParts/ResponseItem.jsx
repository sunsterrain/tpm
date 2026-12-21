import { ThemedButton } from "../ui/ThemedButton.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import {
  FillSecondaryfillView3,
  NarrowResponseIcon,
  WidenResponseIcon,
  PromptView,
  MultiResponseReplyButtonView,
  InputQueueView,
} from "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ResponseDeltaMessageView } from "./ResponseDeltaMessageView.jsx";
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
  let { _: k } = useLingui(),
    [deltaMessage, setDeltaMessage] = React.useState(null),
    [loading, setLoading] = React.useState(
      !!generator && !generator.isClosed(),
    ),
    [inputQueue, setInputQueue] = React.useState([]);
  React.useEffect(() => {
    if (!generator || generator.isClosed()) {
      setLoading(false);
      setDeltaMessage(null);
      return;
    }
    let e = (e) => {
        setDeltaMessage(e);
      },
      t = () => {
        setLoading(false);
        setDeltaMessage(null);
      },
      s = (e) => {
        setInputQueue(e);
      };
    setLoading(true);
    generator.on("streamTextChunk", e);
    generator.on("closed", t);
    generator.on("queuedMessagesChanged", s);
    return () => {
      generator.off("streamTextChunk", e);
      generator.off("closed", t);
      generator.off("queuedMessagesChanged", s);
    };
  }, [generator, response]);
  return (
    <div
      data-element-id="multi-response-item"
      data-element-key={response.id}
      className={joinClassNames("h-full", className)}
      id={"response-" + response.id}
    >
      <div
        className={joinClassNames(
          "relative h-full w-full sm:px-6 sm:py-4 flex-shrink-0 sm:shadow-lg rounded-3xl sm:border transition-all",
          isHighlighted ? "sm:outline sm:outline-2 outline-blue-500" : "",
          widenResponse ? "sm:w-[800px]" : "sm:w-[600px]",
          muted && !isHighlighted ? "opacity-50 hover:opacity-100" : "",
          isPrimary
            ? "sm:border-green-500"
            : "sm:border-gray-200 sm:dark:border-gray-600",
        )}
      >
        <div className="flex items-center justify-between mb-2">
          <button
            data-element-id="multi-response-title-button"
            onClick={onTitleClick}
            className="flex items-center gap-2 hover:bg-gray-100 rounded-lg p-2 transition-colors active:bg-gray-200 dark:hover:bg-white/10"
          >
            <span className="relative">
              {response.combined ? (
                <span className="w-7 h-7 bg-gray-200 dark:bg-gray-700 rounded-full relative flex items-center justify-center">
                  <FillSecondaryfillView3 />
                  <span className="absolute -bottom-2 -end-2">
                    <ModelAndProviderIcons
                      model={response.model}
                      size="extra-small"
                      defaultURL={modelInfo?.iconUrl}
                    />
                  </span>
                </span>
              ) : (
                <ModelAndProviderIcons
                  model={response.model}
                  size="rounded-small"
                  defaultURL={modelInfo?.iconUrl}
                />
              )}
              {response.error ? (
                <span className="w-2 h-2 rounded-full absolute bg-red-500 bottom-0 end-0" />
              ) : null}
            </span>
            <span className="text-gray-500 font-semibold text-xs">
              {response.combined
                ? k({
                    id: "C5ATQG",
                  })
                : modelInfo?.title}
            </span>
          </button>
          <div className=" flex items-center justify-end gap-1">
            <button
              data-element-id="multi-response-width-button"
              onClick={() => setWidenResponse(!widenResponse)}
              className={joinClassNames(
                "dark:hover:text-white/80 hover:bg-black/5 dark:hover:bg-white/20 rounded-md p-1.5 transition-colors h-9 w-9 flex items-center justify-center text-gray-400 hover:text-gray-500 ",
              )}
              data-tooltip-id="global"
              data-tooltip-content={k({
                id: "GIuupZ",
              })}
            >
              {widenResponse ? (
                <NarrowResponseIcon className="w-5 h-5" />
              ) : (
                <WidenResponseIcon className="w-5 h-5" />
              )}
            </button>
            {readOnly || finalized ? null : (
              <button
                data-element-id="multi-response-set-primary-button"
                onClick={onClickSetPrimary}
                className={joinClassNames(
                  "dark:hover:text-white/80 hover:bg-black/5 dark:hover:bg-white/20 rounded-md p-1.5 transition-colors h-9 w-9 flex items-center justify-center",
                  isPrimary
                    ? "text-green-500"
                    : "text-gray-400 hover:text-gray-500 ",
                )}
                data-tooltip-id="global"
                data-tooltip-content={k(
                  isPrimary
                    ? {
                        id: "Td1yRL",
                      }
                    : {
                        id: "IihslU",
                      },
                )}
              >
                {isPrimary ? (
                  <SidebarIconButton className="w-5 h-5" />
                ) : (
                  <CheckIcon className="w-5 h-5" />
                )}
              </button>
            )}
            {readOnly ? null : (
              <ConfirmationButton
                data-element-id="multi-response-delete-button"
                onConfirmed={() => onDelete(response.id)}
                confirmText={() => (
                  <span className="text-red-500 hover:underline font-semibold text-sm">
                    <Trans id="go7MC4" />
                  </span>
                )}
                className="text-gray-400 hover:text-gray-500 dark:hover:text-white/80 hover:bg-black/5 dark:hover:bg-white/20 rounded-md px-2 transition-colors h-9 flex items-center justify-center"
                data-tooltip-id="global"
                data-tooltip-content={k({
                  id: "BMEj6I",
                })}
              >
                <TrashIcon className="w-5 h-5" />
              </ConfirmationButton>
            )}
            {!readOnly && showMultiResponseInfo ? (
              <button
                data-element-id="multi-response-info-button"
                onClick={onShowResponseInfo}
                className="dark:hover:text-white/80 hover:bg-black/5 dark:hover:bg-white/20 rounded-md p-1.5 transition-colors h-9 w-9 flex items-center justify-center text-gray-400 hover:text-gray-500"
                data-tooltip-id="global"
                data-tooltip-content={k({
                  id: "ZCKc3z",
                })}
                aria-label={k({
                  id: "ZCKc3z",
                })}
              >
                <InfoCircleIcon className="w-5 h-5" />
              </button>
            ) : null}
          </div>
        </div>
        <div data-element-id="multi-response-content">
          {response.combined ? (
            <PromptView prompt={response.finalizePrompt} />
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
            <div className="text-red-500 text-sm font-medium mt-2">
              {response.error}
            </div>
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
              <Trans id="ygCKqB" />
            </ThemedButton>
          </div>
        ) : (
          <MultiResponseReplyButtonView onSend={onReply} />
        )}
        {inputQueue?.length ? (
          <div className="absolute bottom-4 end-4">
            <InputQueueView inputQueue={inputQueue} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
