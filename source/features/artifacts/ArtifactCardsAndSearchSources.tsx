import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import {
  type ComponentProps,
  type Key,
  type MouseEventHandler,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { IconButton } from "../../shared/ui/IconButton.tsx";

import { DisclosureChevron } from "../../shared/ui/DisclosureChevron.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ClipboardIcon } from "../../shared/icons/ClipboardIcon.tsx";
import { AlertCircleIcon } from "../../shared/icons/AlertCircleIcon.tsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.tsx";
import { useLingui, Trans } from "@lingui/react";
import { PluginIcon } from "../plugins/PluginIcon.tsx";
import * as React from "react";
import { IsHttpUrl } from "../../shared/utils/IsHttpUrl.ts";
import {
  AttachmentAndImageViewer,
  useAttachmentViewer,
  useViewableImageProps,
} from "../attachments/AttachmentAndImageViewer.tsx";
import { ATTACHMENT_REF_TYPE } from "../attachments/AttachmentReferenceResolver.ts";
import { getProviderTools } from "../providers/providerTools.ts";
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.tsx";
import { toast } from "react-hot-toast";
import { PROVIDER_TOOL_CALL_RESULT_TYPE } from "../providers/ProviderToolConstants.ts";
import { WebSearchSourcesList } from "../chat/conversation/WebSearchSourcesList.tsx";

import { IconTile } from "../../shared/ui/common/IconTile.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { AttachmentChevron } from "../../shared/ui/icons/AttachmentChevron.tsx";
import { CardTitle } from "../../shared/ui/text/CardTitle.tsx";
import { InlineAlertIcon } from "../../shared/ui/icons/InlineAlertIcon.tsx";
import { ToolCallSummaryRow } from "../../shared/ui/layout/ToolCallSummaryRow.tsx";
import { ToolResultText } from "./ui/ToolResultText.tsx";
import { TruncatedCaption } from "../../shared/ui/text/TruncatedCaption.tsx";

import type { Attachment, AttachmentMetadata, ContentPart, Plugin } from "../../shared/types";

interface ArtifactCardsAndSearchSourcesProps {
  plugin: Plugin;
  version: any;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

export function ArtifactCardsAndSearchSources({
  plugin,
  version,
  onClick,
}: ArtifactCardsAndSearchSourcesProps) {
  const { _: translate } = useLingui();
  const showsPluginName = !plugin?.hideUsageInUserConversation;
  const title = (showsPluginName && plugin?.title) || translate("Artifact");
  const { versionNumber, versionCount } = version || {};
  return (
    <ArtifactCard data-element-id="artifact-card-button" type="button" onClick={onClick}>
      <ArtifactIconTile>
        {showsPluginName ? (
          <PluginIcon plugin={plugin} size="regular" />
        ) : (
          <ModularGridIcon className="w-6 h-6" />
        )}
      </ArtifactIconTile>
      <span className="min-w-0 flex-1">
        <CardTitle className="block" title={title}>
          {title}
        </CardTitle>
        <TruncatedCaption className="mt-0.5 leading-5">
          {versionCount > 1 ? (
            <Trans
              id="Version {versionNumber} · View in Artifacts"
              values={{
                versionNumber,
              }}
            />
          ) : (
            <Trans id="View in Artifacts" />
          )}
        </TruncatedCaption>
      </span>
      <AttachmentChevron />
    </ArtifactCard>
  );
}

export function ResponseTruncatedNotice({
  message,
  reason = "answer",
}: {
  message?: ReactNode;
  reason?: string;
}) {
  let headline;
  let explanation;
  let items;
  const raiseMaxTokensTip = (
    <li key="raise-max-tokens">
      <Trans id="If you set Max tokens in the model settings, raise it or reset it to default." />
    </li>
  );
  const splitTaskTip = (
    <li key="split-task">
      <Trans id="Ask for a shorter answer, or split the task into smaller steps." />
    </li>
  );
  const lowerThinkingEffortTip = (
    <li key="lower-thinking-effort">
      <Trans id="Choose a lower thinking effort, so the model thinks less before it answers." />
    </li>
  );
  const shortenChatTip = (
    <li key="shorten-chat">
      <Trans id="Delete some old messages from this chat, or continue in a new chat." />
    </li>
  );
  const checkCustomModelTip = (
    <li key="check-custom-model">
      <Trans
        id={
          'If you are using a custom model, make sure to set a correct Context Length and set the "max_tokens" body parameter to the recommended value by the provider. Contact your model provider for more information.'
        }
      />
    </li>
  );
  if (reason === "thinking") {
    headline = (
      <Trans id="The model used up its output limit while thinking, before it wrote an answer." />
    );
    explanation = (
      <Trans id="Thinking counts toward the max tokens limit of a response. If the model went on to write a long tool call, such as a whole program for a plugin to run, that call was cut off too and can't be shown." />
    );
    items = [lowerThinkingEffortTip, splitTaskTip, raiseMaxTokensTip];
  } else if (reason === "no-answer") {
    headline = (
      <Trans id="The model reached its maximum output length before it wrote any answer." />
    );
    explanation = (
      <Trans id="It was cut off while writing a long tool call, such as a whole program for a plugin to run, or while thinking, so there is nothing to show." />
    );
    items = [
      <li key="smaller-parts">
        <Trans id="Ask the model to do the task in smaller steps, for example to write a long program in several parts." />
      </li>,
      raiseMaxTokensTip,
      lowerThinkingEffortTip,
    ];
  } else if (reason === "context-window") {
    headline = (
      <Trans id="This response was cut off: the chat filled the model's context window." />
    );
    explanation = (
      <Trans id="The context window holds the whole chat and the response being written." />
    );
    items = [shortenChatTip, checkCustomModelTip];
  } else {
    headline = (
      <Trans id="This response was cut off: it reached the model's maximum output length." />
    );
    explanation = (
      <Trans id="The model stopped at the max tokens limit for a single response. The limit is the model's maximum, or the Max tokens value in the model settings when you set one." />
    );
    items = [
      <li key="continue">
        <Trans
          id={'Ask the model to continue where it stopped, for example by sending "Continue".'}
        />
      </li>,
      raiseMaxTokensTip,
      splitTaskTip,
      <li key="long-chat">
        <Trans id="If this chat is very long, it may have filled the model's context window: delete some old messages, or continue in a new chat." />
      </li>,
      checkCustomModelTip,
    ];
  }
  return (
    <div className="text-yellow-600 text-xs my-4 text-start">
      {message ? <div className="my-2 text-red-500">{message}</div> : null}
      <div className="font-semibold my-2">
        <InlineAlertIcon />
        {headline}
      </div>
      <div>{explanation}</div>
      <div>
        <div className="font-semibold my-2">
          <Trans id="Possible workarounds" />:
        </div>
        <ul className="ps-4 list-decimal">{items}</ul>
      </div>
    </div>
  );
}

export class ArtifactErrorBoundary extends React.Component<any, any> {
  constructor(componentProps: any) {
    super(componentProps);
    this.state = {
      hasError: false,
    };
  }
  static getDerivedStateFromError(caughtError: any) {
    return {
      hasError: true,
    };
  }
  componentDidCatch(caughtError: any, errorInfo: any) {
    console.error("render error", caughtError, errorInfo);
  }
  render() {
    return this.state.hasError ? (
      <ArtifactAreaError>
        <Trans id="Failed to display this area. Please contact support." />
      </ArtifactAreaError>
    ) : (
      this.props.children
    );
  }
}

interface SearchSourcesPopoverProps {
  containerRef: RefObject<any>;
  webSearchSources: any[];
  fileAttachments: any[];
}

export function SearchSourcesPopover({
  containerRef,
  webSearchSources,
  fileAttachments,
}: SearchSourcesPopoverProps) {
  const [popoverState, setPopoverState] = useState({
    visible: false,
    x: 0,
    y: 0,
    openAbove: false,
    sources: [],
    file: null,
    popupType: null,
  });
  const closeTimerRef = useRef<number | null>(null);
  const handleMouseLeave = useCallback(() => {
    setPopoverState((previousRecord) => ({
      ...previousRecord,
      visible: false,
    }));
  }, []);
  const scheduleHide = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      handleMouseLeave();
    }, 150);
  }, [handleMouseLeave]);
  const handleMouseEnter = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);
  useEffect(
    () => () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    },
    [],
  );
  const getPopoverPosition = useCallback((anchorElement: any) => {
    const rect = anchorElement.getBoundingClientRect();
    const innerWidth = window.innerWidth;
    const innerHeight = window.innerHeight;
    let left = rect.left;
    if (left + 320 > innerWidth - 16) {
      left = innerWidth - 320 - 16;
    }
    if (left < 16) {
      left = 16;
    }
    const spaceBelow = innerHeight - rect.bottom;
    const top = rect.top;
    const isPlacedBelow = spaceBelow < 280 && top > spaceBelow;
    return {
      x: left,
      y: isPlacedBelow ? rect.top : rect.bottom + 4,
      openAbove: isPlacedBelow,
    };
  }, []);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleMouseover = (event: any) => {
      const sourceBadgeElement = event.target.closest("[data-source-indices]");
      if (sourceBadgeElement) {
        handleMouseEnter();
        const sourceIndices = sourceBadgeElement
          .getAttribute("data-source-indices")
          .split(",")
          .map((attributePart: string) => parseInt(attributePart, 10))
          .filter((attributePart: number) => !isNaN(attributePart))
          .map((item: any) => webSearchSources[item])
          .filter(Boolean);
        if (sourceIndices.length) {
          const { x: popoverX, y: popoverY, openAbove } = getPopoverPosition(sourceBadgeElement);
          setPopoverState({
            visible: true,
            x: popoverX,
            y: popoverY,
            openAbove,
            sources: sourceIndices,
            file: null,
            popupType: "webSearch" as any,
          });
        }
        return;
      }
      const fileElement = event.target.closest("[data-file-index]");
      if (fileElement) {
        handleMouseEnter();
        const fileIndex = parseInt(fileElement.getAttribute("data-file-index"), 10);
        const attachmentList = Array.isArray(fileAttachments) ? fileAttachments : [];
        const item = !isNaN(fileIndex) && fileIndex >= 0 ? attachmentList[fileIndex] : null;
        if (item) {
          const { x: popoverX, y: popoverY, openAbove } = getPopoverPosition(fileElement);
          setPopoverState({
            visible: true,
            x: popoverX,
            y: popoverY,
            openAbove,
            sources: [],
            file: item,
            popupType: "file" as any,
          });
        }
      }
    };
    const handleMouseout = (event: any) => {
      const sourceBadgeElement = event.target.closest("[data-source-indices]");
      const fileElement = event.target.closest("[data-file-index]");
      if (sourceBadgeElement || fileElement) {
        scheduleHide();
      }
    };
    container.addEventListener("mouseover", handleMouseover);
    container.addEventListener("mouseout", handleMouseout);
    return () => {
      container.removeEventListener("mouseover", handleMouseover);
      container.removeEventListener("mouseout", handleMouseout);
    };
  }, [
    webSearchSources,
    fileAttachments,
    handleMouseEnter,
    scheduleHide,
    getPopoverPosition,
    containerRef,
  ]);
  if (
    popoverState.visible &&
    ((popoverState.popupType === "webSearch" && popoverState.sources.length > 0) ||
      (popoverState.popupType === "file" && popoverState.file))
  ) {
    return (
      <div
        id="annotation-popup"
        className="flex flex-col fixed z-50"
        style={{
          left: popoverState.x,
          ...(popoverState.openAbove
            ? {
                bottom: window.innerHeight - popoverState.y + 4,
              }
            : {
                top: popoverState.y - 8,
              }),
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {popoverState.openAbove ? null : <div className="h-2" />}
        <SourcePopoverCard>
          {popoverState.popupType === "webSearch" ? (
            <WebSearchSourcesList sources={popoverState.sources} compact={true} />
          ) : null}
          {popoverState.popupType === "file" && popoverState.file ? (
            <AttachmentAndImageViewer
              previewImage={false}
              fullWidth={true}
              attachmentFile={
                (popoverState.file as any).attachmentFile || {
                  type: "tm_blob_file",
                  metadata: {
                    name: (popoverState.file as any).fileName || "File",
                  },
                }
              }
              showPasteAsText={false}
            />
          ) : null}
        </SourcePopoverCard>
        {popoverState.openAbove ? <div className="h-2" /> : null}
      </div>
    );
  }
  return null;
}

function resolveStoredCard(card: any, storedCards: Record<string, any>) {
  if (card?.type !== ATTACHMENT_REF_TYPE) return card;
  const storedCard = storedCards?.[card.id];
  return storedCard
    ? {
        ...storedCard,
        image: card.image,
      }
    : null;
}

interface ArtifactCardsProps {
  cards: { metadata?: AttachmentMetadata }[] | undefined;
  title: ReactNode;
}

export function ArtifactCards({ cards, title }: ArtifactCardsProps) {
  const { attachmentRegistry } = useAttachmentViewer();
  const { getImageProps } = useViewableImageProps();
  const resolvedCards = cards!
    .map((card) => resolveStoredCard(card, attachmentRegistry))
    .filter(Boolean);
  const getCardImageProps = ({ card, src }: { card: Attachment; src: string }) =>
    getImageProps({
      src,
      alt: card.image?.alt,
      name: card.metadata?.name,
      className: "h-[100px] w-auto max-w-full object-cover rounded-md !my-0",
      enabled: !IsHttpUrl(card.link),
    });
  return (
    <div>
      {title && <div className="text-sm text-gray-500 font-semibold mb-2">{title}</div>}
      <ArtifactCardsRow>
        {resolvedCards.map((card: Attachment, index: Key) => {
          const imgElement =
            card.type === "image" ? (
              <img
                src={card.image?.url}
                alt={card.image?.alt}
                data-element-id="plugin-response-card-image"
                {...(getCardImageProps({
                  card,
                  src: card.image?.url,
                }) as any)}
              />
            ) : card.type === "tm_image_file" ? (
              <div className="h-[100px]">
                <AttachmentBlobUrlHook attachment={card}>
                  {({ blobURL }: { blobURL: any }) => (
                    <img
                      src={blobURL || card.metadata?.base64}
                      alt={card.image?.alt}
                      data-element-id="plugin-response-card-image"
                      {...(getCardImageProps({
                        card,
                        src: blobURL || card.metadata?.base64,
                      }) as any)}
                    />
                  )}
                </AttachmentBlobUrlHook>
              </div>
            ) : (
              <>
                {card.icon ? <img src={card.icon} className="h-8 w-8 rounded-md m-0" /> : null}
                <div className="truncate">
                  <div className="font-semibold truncate">{card.title}</div>
                  <div className="text-gray-500 text-xs truncate">{card.description}</div>
                </div>
              </>
            );
          const text =
            card.type === "image" || card.type === "tm_image_file"
              ? "shrink-0 overflow-hidden"
              : "p-2";
          return IsHttpUrl(card.link) ? (
            <PluginsResponseCard
              data-element-id="plugins-response-card-link"
              data-element-key={card.id || card.link}
              className={`max-w-[300px] shadow hover:shadow-md ${joinClassNames("hover:bg-gray-50 dark:hover:bg-gray-600", text) ?? ""}`}
              href={card.link}
              target="_blank"
              rel="noreferrer noopener"
              key={card.id || index}
            >
              {imgElement}
            </PluginsResponseCard>
          ) : (
            <div
              className={`bg-white dark:bg-gray-700 flex items-center justify-start gap-2 rounded-md shadow max-w-[450px] ${text ?? ""}`}
              data-element-id="plugins-response-card-item"
              data-element-key={card.id || card.image?.url || card.metadata?.name}
              key={card.id || index}
            >
              {imgElement}
            </div>
          );
        })}
      </ArtifactCardsRow>
    </div>
  );
}

const RUNNING_STATUS = "running";
function ArtifactStatusIcon({ status }: { status: "error" | "finished" | "running" }) {
  if (status === "running") {
    return <LoadingSpinner className="w-3 h-3 text-blue-500" />;
  }
  if (status === "finished") {
    return <CheckCircleFilledIcon className="w-3 h-3 text-green-500" />;
  }
  if (status === "error") {
    return <AlertCircleIcon className="w-3 h-3 text-red-500" />;
  }
  return null;
}

function getStatus({
  content,
  callID,
}: {
  content: string | ContentPart[] | null | undefined;
  callID: string;
}) {
  if (!Array.isArray(content) || !callID) return RUNNING_STATUS;
  const callOutput = content.find(
    (item) => item?.type === PROVIDER_TOOL_CALL_RESULT_TYPE && item?.callID === callID,
  );
  if (!callOutput) return RUNNING_STATUS;
  const output = callOutput.output;
  return output?.stderr ? "error" : "finished";
}

interface ToolCodeBlockProps {
  block: Attachment;
  content: string | ContentPart[] | null | undefined;
}

export function ToolCodeBlock({ block, content }: ToolCodeBlockProps) {
  const { _: translate } = useLingui();
  const [isExpanded, setIsExpanded] = useState(false);
  const code = block?.input?.code || "";
  const codePreview = code.length > 100 ? `${code.slice(0, 100)}...` : code;
  const toolCallResult = Array.isArray(content)
    ? content.find(
        (item) => item?.type === PROVIDER_TOOL_CALL_RESULT_TYPE && item?.callID === block?.id,
      )
    : null;
  const status = getStatus({
    content,
    callID: block?.id,
  });
  const codeExecutionTool =
    (getProviderTools() || []).find(
      (providerTool) => providerTool.providerToolID === "PROVIDER_CODE_EXECUTION",
    ) || null;
  return (
    <div data-element-id="provider-tool-call-block" className="w-full mb-2" key={block?.id}>
      <ProviderToolCallToggle
        data-element-id="provider-tool-call-toggle-button"
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <DisclosureChevron className="w-3 h-3 text-gray-400" expanded={isExpanded} />
        <IconTile>
          <PluginIcon size="extra-small" plugin={codeExecutionTool} />
        </IconTile>
        <ToolCallSummaryRow>
          <span className="flex items-center font-semibold gap-1">
            {codeExecutionTool?.title || <Trans id="Code Execution" />}
            <ArtifactStatusIcon status={status} />
          </span>
          {isExpanded ? null : (
            <code
              style={{
                fontFeatureSettings: "tnum",
                fontVariantNumeric: "tabular-nums",
              }}
              className="truncate italic"
            >
              {codePreview}
            </code>
          )}
        </ToolCallSummaryRow>
      </ProviderToolCallToggle>
      {isExpanded ? (
        <div className="mt-2 ms-5 relative">
          <ProviderToolCallCopyButton
            data-element-id="provider-tool-call-copy-button"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              navigator.clipboard.writeText(code);
              toast.success(translate("Copied!"));
            }}
            {...tooltip(translate("Copy code"))}
          >
            <ClipboardIcon className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </ProviderToolCallCopyButton>
          <ToolCodeText>
            <code>{code}</code>
          </ToolCodeText>
          {toolCallResult?.output?.stdout ? (
            <div className="mt-2">
              <div className="text-gray-500 dark:text-gray-400 text-xs mb-1">
                <Trans id="Output:" />
              </div>
              <ToolResultText className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-900">
                {toolCallResult.output.stdout}
              </ToolResultText>
            </div>
          ) : null}
          {toolCallResult?.output?.stderr ? (
            <div className="mt-2">
              <div className="text-xs text-red-500 mb-1">
                <Trans id="Error:" />
              </div>
              <ToolResultText className="text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-900/20">
                {toolCallResult.output.stderr}
              </ToolResultText>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function ArtifactCard(props: ButtonProps) {
  return (
    <Button
      className="flex items-center text-slate-900 dark:text-white bg-white dark:bg-white/5 rounded-xl gap-3 transition-colors p-2 text-start border focus-visible:outline-offset-2 focus-visible:outline border-slate-200 max-w-full focus-visible:outline-blue-500 focus-visible:outline-2 w-72 hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:hover:border-white/25 dark:hover:bg-white/10"
      {...props}
    />
  );
}

function ArtifactIconTile(props: ComponentProps<"span">) {
  return (
    <span
      className="text-slate-500 dark:text-slate-400 flex items-center bg-slate-100 dark:bg-white/10 shrink-0 rounded-lg overflow-hidden h-11 w-11 justify-center"
      {...props}
    />
  );
}

function ArtifactAreaError(props: ComponentProps<"div">) {
  return (
    <div
      className="p-4 rounded-md text-sm font-semibold text-red-500 border-red-200 bg-red-50"
      {...props}
    />
  );
}

function SourcePopoverCard(props: ComponentProps<"div">) {
  return (
    <div
      className="border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-2 rounded-2xl overflow-y-auto border shadow-lg max-w-sm w-80 max-h-64"
      {...props}
    />
  );
}

function ArtifactCardsRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-start justify-start gap-2 w-full py-2 overflow-auto max-w-full no-scrollbar fade-right-edge ps-[2px]"
      {...props}
    />
  );
}

function PluginsResponseCard({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={`flex items-center justify-start bg-white dark:bg-gray-700 font-normal gap-2 rounded-md transition-all no-underline ${className ?? ""}`}
      {...props}
    />
  );
}

function ProviderToolCallToggle(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      className="flex items-center justify-start gap-2 w-full text-start hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md -ms-1 transition-colors"
      padding="icon"
      {...props}
    />
  );
}

function ProviderToolCallCopyButton(props: ButtonProps) {
  return (
    <Button
      className="bg-gray-200 dark:bg-gray-600 rounded-md transition-colors p-1.5 absolute top-2 end-2 hover:bg-gray-300 dark:hover:bg-gray-500"
      {...props}
    />
  );
}

function ToolCodeText(props: ComponentProps<"pre">) {
  return (
    <pre
      className="bg-gray-100 dark:bg-gray-800 whitespace-pre-wrap break-words text-xs rounded-md p-3 pe-10 overflow-x-auto"
      {...props}
    />
  );
}
