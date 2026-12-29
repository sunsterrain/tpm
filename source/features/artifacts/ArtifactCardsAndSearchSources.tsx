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
import { useCallback, useEffect, useRef, useState } from "react";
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
import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { IconTile } from "../../shared/ui/common/IconTile.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Box } from "../../shared/ui/Box.tsx";
import { CodeText } from "../../shared/ui/CodeText.tsx";
import { AttachmentChevron } from "../../shared/ui/icons/AttachmentChevron.tsx";
import { CardTitle } from "../../shared/ui/text/CardTitle.tsx";
import { InlineAlertIcon } from "../../shared/ui/icons/InlineAlertIcon.tsx";
import { ToolCallSummaryRow } from "../../shared/ui/layout/ToolCallSummaryRow.tsx";
import { ToolResultText } from "./ui/ToolResultText.tsx";
import { TruncatedCaption } from "../../shared/ui/text/TruncatedCaption.tsx";
import {
  ArtifactAreaError,
  ArtifactCard,
  ArtifactCardsHeading,
  ArtifactCardsRow,
  ArtifactIconTile,
  PluginsResponseCard,
  PluginsResponseCardItem,
  PossibleWorkaroundsSection,
  ProviderToolCallCopyButton,
  ProviderToolCallToggle,
  SourcePopoverCard,
  ToolCodeText,
} from "./ArtifactCardsAndSearchSourcesElements.tsx";
import type { Attachment, AttachmentMetadata, ContentPart, Plugin } from "../../shared/types";
import type { Key, MouseEventHandler, ReactNode, RefObject } from "react";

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
  const { _ } = useLingui();
  const showsPluginName = !plugin?.hideUsageInUserConversation;
  const title =
    (showsPluginName && plugin?.title) ||
    _({
      id: "xdkqLV" /* Artifact */,
    });
  const { versionNumber, versionCount } = version || {};
  return (
    <ArtifactCard data-element-id="artifact-card-button" type="button" onClick={onClick}>
      <ArtifactIconTile>
        {showsPluginName ? (
          <PluginIcon plugin={plugin} size="regular" />
        ) : (
          <ModularGridIcon size="6" />
        )}
      </ArtifactIconTile>
      <Text minZero grow>
        <CardTitle block title={title}>
          {title}
        </CardTitle>
        <TruncatedCaption mt="0.5" leading="5">
          {versionCount > 1 ? (
            <Trans
              id="_cGBKt"
              /* Version {versionNumber} · View in Artifacts */ values={{
                versionNumber,
              }}
            />
          ) : (
            <Trans id="xKObok" /* View in Artifacts */ />
          )}
        </TruncatedCaption>
      </Text>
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
      <Trans
        id="cCnpv8" /* If you set Max tokens in the model settings, raise it or reset it to default. */
      />
    </li>
  );
  const splitTaskTip = (
    <li key="split-task">
      <Trans id="u2ZV2Q" /* Ask for a shorter answer, or split the task into smaller steps. */ />
    </li>
  );
  const lowerThinkingEffortTip = (
    <li key="lower-thinking-effort">
      <Trans
        id="F1aTJW" /* Choose a lower thinking effort, so the model thinks less before it answers. */
      />
    </li>
  );
  const shortenChatTip = (
    <li key="shorten-chat">
      <Trans
        id="y7CPvF" /* Delete some old messages from this chat, or continue in a new chat. */
      />
    </li>
  );
  const checkCustomModelTip = (
    <li key="check-custom-model">
      <Trans
        id="mYZR41" /* If you are using a custom model, make sure to set a correct Context Length and set the "ma... */
      />
    </li>
  );
  if (reason === "thinking") {
    headline = (
      <Trans
        id="g-iCag" /* The model used up its output limit while thinking, before it wrote an answer. */
      />
    );
    explanation = (
      <Trans
        id="XhadCl" /* Thinking counts toward the max tokens limit of a response. If the model went on to write a... */
      />
    );
    items = [lowerThinkingEffortTip, splitTaskTip, raiseMaxTokensTip];
  } else if (reason === "no-answer") {
    headline = (
      <Trans
        id="zmpPL5" /* The model reached its maximum output length before it wrote any answer. */
      />
    );
    explanation = (
      <Trans
        id="9UdA2t" /* It was cut off while writing a long tool call, such as a whole program for a plugin to run... */
      />
    );
    items = [
      <li key="smaller-parts">
        <Trans
          id="rTxxHg" /* Ask the model to do the task in smaller steps, for example to write a long program in seve... */
        />
      </li>,
      raiseMaxTokensTip,
      lowerThinkingEffortTip,
    ];
  } else if (reason === "context-window") {
    headline = (
      <Trans
        id="G7m68n" /* This response was cut off: the chat filled the model's context window. */
      />
    );
    explanation = (
      <Trans
        id="THWO8g" /* The context window holds the whole chat and the response being written. */
      />
    );
    items = [shortenChatTip, checkCustomModelTip];
  } else {
    headline = (
      <Trans
        id="N0L0Vs" /* This response was cut off: it reached the model's maximum output length. */
      />
    );
    explanation = (
      <Trans
        id="4vYsz2" /* The model stopped at the max tokens limit for a single response. The limit is the model's... */
      />
    );
    items = [
      <li key="continue">
        <Trans
          id="AfZ3Pv" /* Ask the model to continue where it stopped, for example by sending "Continue". */
        />
      </li>,
      raiseMaxTokensTip,
      splitTaskTip,
      <li key="long-chat">
        <Trans
          id="lLfLic" /* If this chat is very long, it may have filled the model's context window: delete some old... */
        />
      </li>,
      checkCustomModelTip,
    ];
  }
  return (
    <PossibleWorkaroundsSection>
      {message ? (
        <Box my="2" tone="error">
          {message}
        </Box>
      ) : null}
      <Stack weight="semibold" my="2">
        <InlineAlertIcon />
        {headline}
      </Stack>
      <div>{explanation}</div>
      <div>
        <Stack weight="semibold" my="2">
          <Trans id="PfQA36" /* Possible workarounds */ />:
        </Stack>
        <Box as="ul" ps="4" marker="decimal">
          {items}
        </Box>
      </div>
    </PossibleWorkaroundsSection>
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
        <Trans id="8fAjC9" /* Failed to display this area. Please contact support. */ />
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
      <Stack
        id="annotation-popup"
        layout="column"
        position="fixed"
        layer="50"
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
        {popoverState.openAbove ? null : <Box h="2" />}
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
        {popoverState.openAbove ? <Box h="2" /> : null}
      </Stack>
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
      {title && <ArtifactCardsHeading>{title}</ArtifactCardsHeading>}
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
              <Box h="100px">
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
              </Box>
            ) : (
              <>
                {card.icon ? (
                  <Box as="img" src={card.icon} box="8" rounded="md" flushMargin />
                ) : null}
                <Stack truncate>
                  <Stack weight="semibold" truncate>
                    {card.title}
                  </Stack>
                  <Stack tone="captionGray" textSize="xs" truncate>
                    {card.description}
                  </Stack>
                </Stack>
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
              maxWidth="300px"
              shadow="base"
              hoverShadow="md"
              className={joinClassNames("hover:bg-gray-50 dark:hover:bg-gray-600", text)}
              href={card.link}
              target="_blank"
              rel="noreferrer noopener"
              key={card.id || index}
            >
              {imgElement}
            </PluginsResponseCard>
          ) : (
            <PluginsResponseCardItem
              data-element-id="plugins-response-card-item"
              data-element-key={card.id || card.image?.url || card.metadata?.name}
              shadow="base"
              maxWidth="450px"
              className={text}
              key={card.id || index}
            >
              {imgElement}
            </PluginsResponseCardItem>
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
    return <CheckCircleFilledIcon size="3" tone="green-500" />;
  }
  if (status === "error") {
    return <AlertCircleIcon size="3" tone="red-500" />;
  }
  return null;
}

function getStatus({ content, callID }: { content: string | ContentPart[] | null | undefined; callID: string }) {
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
  const { _ } = useLingui();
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
    <Stack data-element-id="provider-tool-call-block" fullWidth mb="2" key={block?.id}>
      <ProviderToolCallToggle
        data-element-id="provider-tool-call-toggle-button"
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <DisclosureChevron size="3" tone="gray-400" expanded={isExpanded} />
        <IconTile>
          <PluginIcon size="extra-small" plugin={codeExecutionTool} />
        </IconTile>
        <ToolCallSummaryRow>
          <InlineRow weight="semibold" gap="1">
            {codeExecutionTool?.title || <Trans id="tyxkc0" /* Code Execution */ />}
            <ArtifactStatusIcon status={status} />
          </InlineRow>
          {isExpanded ? null : (
            <CodeText
              style={{
                fontFeatureSettings: "tnum",
                fontVariantNumeric: "tabular-nums",
              }}
              truncate
              italic
            >
              {codePreview}
            </CodeText>
          )}
        </ToolCallSummaryRow>
      </ProviderToolCallToggle>
      {isExpanded ? (
        <Stack mt="2" ms="5" position="relative">
          <ProviderToolCallCopyButton
            data-element-id="provider-tool-call-copy-button"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              navigator.clipboard.writeText(code);
              toast.success(
                _({
                  id: "PiH3UR" /* Copied! */,
                }),
              );
            }}
            {...tooltip(
              _({
                id: "NmPNJJ" /* Copy code */,
              }),
            )}
          >
            <ClipboardIcon size="4" tone="gray-600 | gray-300" />
          </ProviderToolCallCopyButton>
          <ToolCodeText>
            <code>{code}</code>
          </ToolCodeText>
          {toolCallResult?.output?.stdout ? (
            <Stack mt="2">
              <Box tone="grayMuted" textSize="xs" mb="1">
                <Trans id="xmmt-l" /* Output: */ />
              </Box>
              <ToolResultText tone="grayLabel" fill="codeGray">
                {toolCallResult.output.stdout}
              </ToolResultText>
            </Stack>
          ) : null}
          {toolCallResult?.output?.stderr ? (
            <Stack mt="2">
              <Stack textSize="xs" tone="error" mb="1">
                <Trans id="4BITzH" /* Error: */ />
              </Stack>
              <ToolResultText tone="dangerSoft" fill="redSoft">
                {toolCallResult.output.stderr}
              </ToolResultText>
            </Stack>
          ) : null}
        </Stack>
      ) : null}
    </Stack>
  );
}
