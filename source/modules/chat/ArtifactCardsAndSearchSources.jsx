import { ClipboardIcon } from "../icons/ClipboardIcon.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { WarningIcon } from "../icons/ReactIconsMediumPack.jsx";
import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import "../icons/OpenInSquareIcon.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { AttachmentAndImageViewer } from "./AttachmentAndImageViewer.jsx";
import { useAttachmentViewer } from "./AttachmentAndImageViewer.jsx";
import { useViewableImageProps } from "./AttachmentAndImageViewer.jsx";
import { ATTACHMENT_REF_TYPE } from "./AttachmentReferenceResolver.jsx";
import { getProviderTools } from "../ChatUtilities.jsx";
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.jsx";
import { toast } from "react-hot-toast";
import { PROVIDER_TOOL_CALL_RESULT_TYPE } from "../providers/ProviderToolConstants.jsx";
function ArtifactCardsAndSearchSources({ plugin, version, onClick }) {
  const { _ } = useLingui();
  const isMissing = !plugin?.hideUsageInUserConversation;
  const title =
    (isMissing && plugin?.title) ||
    _({
      id: "xdkqLV" /* Artifact */,
    });
  const { versionNumber, versionCount } = version || {};
  return (
    <Button
      data-element-id="artifact-card-button"
      type="button"
      onClick={onClick}
      layout="row"
      tone="strong"
      fill="glass"
      rounded="xl"
      gap="3"
      transition="colors"
      padding="iconMd"
      align="start"
      border
      outlineOffset
      ring
      line="slateLight"
      maxWidth="full"
      outlineColor="blueBright"
      outlineWidth="2"
      className="w-72 hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:hover:border-white/25 dark:hover:bg-white/10"
    >
      <Text
        tone="soft"
        layout="row"
        fill="slate"
        noShrink
        rounded="lg"
        overflowHidden
        h="11"
        w="11"
        justify="center"
      >
        {isMissing ? (
          <PluginIcon plugin={plugin} size="regular" />
        ) : (
          <ModularGridIcon className="h-6 w-6" />
        )}
      </Text>
      <Text minZero grow>
        <Text
          block
          truncate
          scale="sm"
          weight="medium"
          leading="5"
          title={title}
        >
          {title}
        </Text>
        <Text mt="0.5" block truncate scale="xs" leading="5" tone="soft">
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
        </Text>
      </Text>
      <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
    </Button>
  );
}
function ResponseTruncatedNotice({ message, reason = "answer" }) {
  let message2;
  let message3;
  let items;
  const liElement = (
    <li key="raise-max-tokens">
      <Trans
        id="cCnpv8" /* If you set Max tokens in the model settings, raise it or reset it to default. */
      />
    </li>
  );
  const liElement2 = (
    <li key="split-task">
      <Trans
        id="u2ZV2Q" /* Ask for a shorter answer, or split the task into smaller steps. */
      />
    </li>
  );
  const liElement3 = (
    <li key="lower-thinking-effort">
      <Trans
        id="F1aTJW" /* Choose a lower thinking effort, so the model thinks less before it answers. */
      />
    </li>
  );
  const liElement4 = (
    <li key="shorten-chat">
      <Trans
        id="y7CPvF" /* Delete some old messages from this chat, or continue in a new chat. */
      />
    </li>
  );
  const liElement5 = (
    <li key="check-custom-model">
      <Trans
        id="mYZR41" /* If you are using a custom model, make sure to set a correct Context Length and set the "ma... */
      />
    </li>
  );
  if (reason === "thinking") {
    message2 = (
      <Trans
        id="g-iCag" /* The model used up its output limit while thinking, before it wrote an answer. */
      />
    );
    message3 = (
      <Trans
        id="XhadCl" /* Thinking counts toward the max tokens limit of a response. If the model went on to write a... */
      />
    );
    items = [liElement3, liElement2, liElement];
  } else if (reason === "no-answer") {
    message2 = (
      <Trans
        id="zmpPL5" /* The model reached its maximum output length before it wrote any answer. */
      />
    );
    message3 = (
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
      liElement,
      liElement3,
    ];
  } else if (reason === "context-window") {
    message2 = (
      <Trans
        id="G7m68n" /* This response was cut off: the chat filled the model's context window. */
      />
    );
    message3 = (
      <Trans
        id="THWO8g" /* The context window holds the whole chat and the response being written. */
      />
    );
    items = [liElement4, liElement5];
  } else {
    message2 = (
      <Trans
        id="N0L0Vs" /* This response was cut off: it reached the model's maximum output length. */
      />
    );
    message3 = (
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
      liElement,
      liElement2,
      <li key="long-chat">
        <Trans
          id="lLfLic" /* If this chat is very long, it may have filled the model's context window: delete some old... */
        />
      </li>,
      liElement5,
    ];
  }
  return (
    <Stack className="text-yellow-600" textSize="xs" my="4" textAlign="start">
      {message ? (
        <Box my="2" tone="error">
          {message}
        </Box>
      ) : null}
      <Stack weight="semibold" my="2">
        <WarningIcon className="inline-block me-1 w-4 h-4" />
        {message2}
      </Stack>
      <div>{message3}</div>
      <div>
        <Stack weight="semibold" my="2">
          <Trans id="PfQA36" /* Possible workarounds */ />:
        </Stack>
        <ul className="list-decimal ps-4">{items}</ul>
      </div>
    </Stack>
  );
}
class ArtifactErrorBoundary extends React.default.Component {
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
      <Box
        padding="4"
        rounded="md"
        textSize="sm"
        weight="semibold"
        tone="error"
        line="danger"
        fill="danger"
      >
        <Trans
          id="8fAjC9" /* Failed to display this area. Please contact support. */
        />
      </Box>
    ) : (
      this.props.children
    );
  }
}
function getHostname(url) {
  if (typeof url != "string" || !url.trim()) return "";
  try {
    return new URL(url).hostname || "";
  } catch (error) {
    const match = url.trim().match(/^https?:\/\/([^/]+)/i);
    return match?.[1] || "";
  }
}
import { WebSearchSourcesList as WebSearchSourcesListView } from "./ArtifactCardsAndSearchSourcesParts/WebSearchSourcesList.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { IconTile } from "../components/common/IconTile.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { CodeText } from "../components/ui/CodeText.jsx";
import { Preformatted } from "../components/ui/Preformatted.jsx";
function SearchSourcesPopover({
  containerRef,
  webSearchSources,
  fileAttachments,
}) {
  const [popoverState, setPopoverState] = useState({
    visible: false,
    x: 0,
    y: 0,
    openAbove: false,
    sources: [],
    file: null,
    popupType: null,
  });
  const ref = useRef(null);
  const handleMouseLeave = useCallback(() => {
    setPopoverState((previousRecord) => ({
      ...previousRecord,
      visible: false,
    }));
  }, []);
  const scheduleHide = useCallback(() => {
    if (ref.current) {
      clearTimeout(ref.current);
    }
    ref.current = setTimeout(() => {
      handleMouseLeave();
    }, 150);
  }, [handleMouseLeave]);
  const handleMouseEnter = useCallback(() => {
    if (ref.current) {
      clearTimeout(ref.current);
      ref.current = null;
    }
  }, []);
  useEffect(
    () => () => {
      if (ref.current) {
        clearTimeout(ref.current);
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
    const amount = innerHeight - rect.bottom;
    const top = rect.top;
    const matches = amount < 280 && top > amount;
    return {
      x: left,
      y: matches ? rect.top : rect.bottom + 4,
      openAbove: matches,
    };
  }, []);
  useEffect(() => {
    const current = containerRef.current;
    if (!current) return;
    const handleMouseover = (event) => {
      const element = event.target.closest("[data-source-indices]");
      if (element) {
        handleMouseEnter();
        const filtered = element
          .getAttribute("data-source-indices")
          .split(",")
          .map((attributePart) => parseInt(attributePart, 10))
          .filter((attributePart) => !isNaN(attributePart))
          .map((item) => webSearchSources[item])
          .filter(Boolean);
        if (filtered.length) {
          const {
            x: popoverX,
            y: popoverY,
            openAbove,
          } = getPopoverPosition(element);
          setPopoverState({
            visible: true,
            x: popoverX,
            y: popoverY,
            openAbove,
            sources: filtered,
            file: null,
            popupType: "webSearch",
          });
        }
        return;
      }
      const fileElement = event.target.closest("[data-file-index]");
      if (fileElement) {
        handleMouseEnter();
        const int = parseInt(fileElement.getAttribute("data-file-index"), 10);
        const items = Array.isArray(fileAttachments) ? fileAttachments : [];
        const item = !isNaN(int) && int >= 0 ? items[int] : null;
        if (item) {
          const {
            x: popoverX,
            y: popoverY,
            openAbove,
          } = getPopoverPosition(fileElement);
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
      const element = event.target.closest("[data-source-indices]");
      const fileElement = event.target.closest("[data-file-index]");
      if (element || fileElement) {
        scheduleHide();
      }
    };
    current.addEventListener("mouseover", handleMouseover);
    current.addEventListener("mouseout", handleMouseout);
    return () => {
      current.removeEventListener("mouseover", handleMouseover);
      current.removeEventListener("mouseout", handleMouseout);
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
    ((popoverState.popupType === "webSearch" &&
      popoverState.sources.length > 0) ||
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
        <Box
          line="zinc"
          fill="raised"
          padding="2"
          rounded="2xl"
          overflow="yAuto"
          bordered
          shadow="lg"
          maxWidth="sm"
          className="w-80 max-h-64"
        >
          {popoverState.popupType === "webSearch" ? (
            <WebSearchSourcesListView
              sources={popoverState.sources}
              compact={true}
            />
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
        </Box>
        {popoverState.openAbove ? <div className="h-2" /> : null}
      </Stack>
    );
  }
  return null;
}
function ArtifactCards({ cards, title }) {
  const { attachmentRegistry } = useAttachmentViewer();
  const { getImageProps } = useViewableImageProps();
  const filtered = cards
    .map((card) =>
      ((card, storedCards) => {
        if (card?.type !== ATTACHMENT_REF_TYPE) return card;
        const storedCard = storedCards?.[card.id];
        return storedCard
          ? {
              ...storedCard,
              image: card.image,
            }
          : null;
      })(card, attachmentRegistry),
    )
    .filter(Boolean);
  const getImageProps2 = ({ card, src }) =>
    getImageProps({
      src,
      alt: card.image?.alt,
      name: card.metadata?.name,
      className: "h-[100px] w-auto max-w-full object-cover rounded-md !my-0",
      enabled: !IsHttpUrl(card.link),
    });
  return (
    <div>
      {title && (
        <Stack textSize="sm" tone="captionGray" weight="semibold" mb="2">
          {title}
        </Stack>
      )}
      <Row
        align="start"
        justify="start"
        gap="2"
        fullWidth
        py="2"
        overflow="auto"
        maxWidth="full"
        className="no-scrollbar fade-right-edge ps-[2px]"
      >
        {filtered.map((card, index) => {
          const imgElement =
            card.type === "image" ? (
              <img
                src={card.image?.url}
                alt={card.image?.alt}
                data-element-id="plugin-response-card-image"
                {...getImageProps2({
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
                      {...getImageProps2({
                        card,
                        src: blobURL || card.metadata?.base64,
                      })}
                    />
                  )}
                </AttachmentBlobUrlHook>
              </div>
            ) : (
              <>
                {card.icon ? (
                  <img src={card.icon} className="w-8 h-8 m-0 rounded-md" />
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
            <Anchor
              data-element-id="plugins-response-card-link"
              data-element-key={card.id || card.link}
              layout="rowStart"
              fill="whiteGray"
              weight="normal"
              gap="2"
              rounded="md"
              transition="all"
              noUnderline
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
            </Anchor>
          ) : (
            <Stack
              data-element-id="plugins-response-card-item"
              data-element-key={
                card.id || card.image?.url || card.metadata?.name
              }
              fill="whiteGray"
              layout="row"
              align="center"
              justify="start"
              gap="2"
              rounded="md"
              className={joinClassNames("shadow max-w-[450px]", text)}
              key={card.id || index}
            >
              {imgElement}
            </Stack>
          );
        })}
      </Row>
    </div>
  );
}
const RUNNING_STATUS = "running";
function Component({ status }) {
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
function ToolCodeBlock({ block, content }) {
  const { _ } = useLingui();
  const [isExpanded, setIsExpanded] = useState(false);
  const code = block?.input?.code || "";
  const text = code.length > 100 ? `${code.slice(0, 100)}...` : code;
  const toolCallResult = Array.isArray(content)
    ? content.find(
        (item) =>
          item?.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
          item?.callID === block?.id,
      )
    : null;
  const status = (({ content, callID }) => {
    if (!Array.isArray(content) || !callID) return RUNNING_STATUS;
    const found = content.find(
      (item) =>
        item?.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
        item?.callID === callID,
    );
    if (!found) return RUNNING_STATUS;
    const output = found.output;
    return output?.stderr ? "error" : "finished";
  })({
    content,
    callID: block?.id,
  });
  const found =
    (getProviderTools() || []).find(
      (providerTool) =>
        providerTool.providerToolID === "PROVIDER_CODE_EXECUTION",
    ) || null;
  return (
    <Stack
      data-element-id="provider-tool-call-block"
      fullWidth
      mb="2"
      key={block?.id}
    >
      <IconButton
        data-element-id="provider-tool-call-toggle-button"
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        layout="rowStart"
        gap="2"
        fullWidth
        align="start"
        className="hover:bg-gray-100 dark:hover:bg-gray-800"
        rounded="md"
        padding="icon"
        extraClassName="-ms-1"
        transition="colors"
      >
        <ChevronRightIcon
          className={`w-3 h-3 text-gray-400 transition-transform ${isExpanded ? "rotate-90 rtl:-rotate-90" : ""}`}
        />
        <IconTile>
          <PluginIcon size="extra-small" plugin={found} />
        </IconTile>
        <Row
          textSize="xs"
          tone="body"
          truncate
          fullWidth
          justify="start"
          gap="2"
        >
          <InlineRow weight="semibold" gap="1">
            {found?.title || <Trans id="tyxkc0" /* Code Execution */ />}
            <Component status={status} />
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
              {text}
            </CodeText>
          )}
        </Row>
      </IconButton>
      {isExpanded ? (
        <Stack mt="2" ms="5" position="relative">
          <Button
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
            fill="grayDeep"
            rounded="md"
            transition="colors"
            padding="iconLg"
            position="absolute"
            edge="top2"
            className="end-2 hover:bg-gray-300 dark:hover:bg-gray-500"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "NmPNJJ" /* Copy code */,
            })}
          >
            <ClipboardIcon className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </Button>
          <Preformatted
            fill="grayLight"
            wrapText="keepAndWrap"
            scale="xs"
            rounded="md"
            padding="3"
            pe="10"
            scroll="x"
          >
            <code>{code}</code>
          </Preformatted>
          {toolCallResult?.output?.stdout ? (
            <Stack mt="2">
              <Box tone="grayMuted" textSize="xs" mb="1">
                <Trans id="xmmt-l" /* Output: */ />
              </Box>
              <Preformatted
                tone="grayLabel"
                fill="codeGray"
                wrapText="keepAndWrap"
                scale="xs"
                rounded="md"
                scroll="x"
                className="p-2"
              >
                {toolCallResult.output.stdout}
              </Preformatted>
            </Stack>
          ) : null}
          {toolCallResult?.output?.stderr ? (
            <Stack mt="2">
              <Stack textSize="xs" tone="error" mb="1">
                <Trans id="4BITzH" /* Error: */ />
              </Stack>
              <Preformatted
                tone="dangerSoft"
                fill="redSoft"
                wrapText="keepAndWrap"
                scale="xs"
                rounded="md"
                scroll="x"
                className="p-2"
              >
                {toolCallResult.output.stderr}
              </Preformatted>
            </Stack>
          ) : null}
        </Stack>
      ) : null}
    </Stack>
  );
}
export { getHostname };
export { ArtifactCardsAndSearchSources };
export { ResponseTruncatedNotice };
export { ArtifactErrorBoundary };
export { WebSearchSourcesListView };
export { SearchSourcesPopover };
export { ArtifactCards };
export { ToolCodeBlock };
