import { tooltip } from "../../shared/ui/tooltip.js";
import { ClipboardIcon } from "../../shared/icons/ClipboardIcon.jsx";
import { AlertCircleIcon } from "../../shared/icons/AlertCircleIcon.jsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { IsHttpUrl } from "../../shared/utils/IsHttpUrl.js";
import {
  AttachmentAndImageViewer,
  useAttachmentViewer,
  useViewableImageProps,
} from "../attachments/AttachmentAndImageViewer.jsx";
import { ATTACHMENT_REF_TYPE } from "../attachments/AttachmentReferenceResolver.js";
import { getProviderTools } from "../providers/providerTools.js";
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.jsx";
import { toast } from "react-hot-toast";
import { PROVIDER_TOOL_CALL_RESULT_TYPE } from "../providers/ProviderToolConstants.js";
import { WebSearchSourcesList } from "../chat/conversation/WebSearchSourcesList.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { IconTile } from "../../shared/ui/common/IconTile.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import { CodeText } from "../../shared/ui/CodeText.jsx";
import { AttachmentChevron } from "../../shared/ui/icons/AttachmentChevron.jsx";
import { CardTitle } from "../../shared/ui/text/CardTitle.jsx";
import { InlineAlertIcon } from "../../shared/ui/icons/InlineAlertIcon.jsx";
import { ToolCallSummaryRow } from "../../shared/ui/layout/ToolCallSummaryRow.jsx";
import { ToolResultText } from "./ui/ToolResultText.jsx";
import { TruncatedCaption } from "../../shared/ui/text/TruncatedCaption.jsx";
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
} from "./ArtifactCardsAndSearchSourcesElements.jsx";

export function ArtifactCardsAndSearchSources({ plugin, version, onClick }) {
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
          <ModularGridIcon className="h-6 w-6" />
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

export function ResponseTruncatedNotice({ message, reason = "answer" }) {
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
        <ul className="list-decimal ps-4">{items}</ul>
      </div>
    </PossibleWorkaroundsSection>
  );
}

export class ArtifactErrorBoundary extends React.default.Component {
  constructor(componentProps) {
    super(componentProps);
    this.state = {
      hasError: false,
    };
  }
  static getDerivedStateFromError(caughtError) {
    return {
      hasError: true,
    };
  }
  componentDidCatch(caughtError, errorInfo) {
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

export function SearchSourcesPopover({ containerRef, webSearchSources, fileAttachments }) {
  const [popoverState, setPopoverState] = useState({
    visible: false,
    x: 0,
    y: 0,
    openAbove: false,
    sources: [],
    file: null,
    popupType: null,
  });
  const closeTimerRef = useRef(null);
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
  const getPopoverPosition = useCallback((anchorElement) => {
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
    const handleMouseover = (event) => {
      const sourceBadgeElement = event.target.closest("[data-source-indices]");
      if (sourceBadgeElement) {
        handleMouseEnter();
        const sourceIndices = sourceBadgeElement
          .getAttribute("data-source-indices")
          .split(",")
          .map((attributePart) => parseInt(attributePart, 10))
          .filter((attributePart) => !isNaN(attributePart))
          .map((item) => webSearchSources[item])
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
            popupType: "webSearch",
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
            popupType: "file",
          });
        }
      }
    };
    const handleMouseout = (event) => {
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
                popoverState.file.attachmentFile || {
                  type: "tm_blob_file",
                  metadata: {
                    name: popoverState.file.fileName || "File",
                  },
                }
              }
              showPasteAsText={false}
            />
          ) : null}
        </SourcePopoverCard>
        {popoverState.openAbove ? <div className="h-2" /> : null}
      </Stack>
    );
  }
  return null;
}

function resolveStoredCard(card, storedCards) {
  if (card?.type !== ATTACHMENT_REF_TYPE) return card;
  const storedCard = storedCards?.[card.id];
  return storedCard
    ? {
        ...storedCard,
        image: card.image,
      }
    : null;
}

export function ArtifactCards({ cards, title }) {
  const { attachmentRegistry } = useAttachmentViewer();
  const { getImageProps } = useViewableImageProps();
  const resolvedCards = cards
    .map((card) => resolveStoredCard(card, attachmentRegistry))
    .filter(Boolean);
  const getCardImageProps = ({ card, src }) =>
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
        {resolvedCards.map((card, index) => {
          const imgElement =
            card.type === "image" ? (
              <img
                src={card.image?.url}
                alt={card.image?.alt}
                data-element-id="plugin-response-card-image"
                {...getCardImageProps({
                  card,
                  src: card.image?.url,
                })}
              />
            ) : card.type === "tm_image_file" ? (
              <div className="h-[100px]">
                <AttachmentBlobUrlHook attachment={card}>
                  {({ blobURL }) => (
                    <img
                      src={blobURL || card.metadata?.base64}
                      alt={card.image?.alt}
                      data-element-id="plugin-response-card-image"
                      {...getCardImageProps({
                        card,
                        src: blobURL || card.metadata?.base64,
                      })}
                    />
                  )}
                </AttachmentBlobUrlHook>
              </div>
            ) : (
              <>
                {card.icon ? <img src={card.icon} className="w-8 h-8 m-0 rounded-md" /> : null}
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
              className={joinClassNames(
                "shadow max-w-[300px] hover:bg-gray-50 dark:hover:bg-gray-600 hover:shadow-md",
                text,
              )}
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
              className={joinClassNames("shadow max-w-[450px]", text)}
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
function ArtifactStatusIcon({ status }) {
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

function getStatus({ content, callID }) {
  if (!Array.isArray(content) || !callID) return RUNNING_STATUS;
  const callOutput = content.find(
    (item) => item?.type === PROVIDER_TOOL_CALL_RESULT_TYPE && item?.callID === callID,
  );
  if (!callOutput) return RUNNING_STATUS;
  const output = callOutput.output;
  return output?.stderr ? "error" : "finished";
}

export function ToolCodeBlock({ block, content }) {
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
        <ChevronRightIcon
          className={`w-3 h-3 text-gray-400 transition-transform ${isExpanded ? "rotate-90 rtl:-rotate-90" : ""}`}
        />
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
            <ClipboardIcon className="w-4 h-4 text-gray-600 dark:text-gray-300" />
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
