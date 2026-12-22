import { ClipboardIcon } from "../icons/ClipboardIcon.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { WarningIcon } from "../icons/ReactIconsMediumPack.jsx";
import * as React from "react";
import "../icons/OpenInSquareIcon.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { AttachmentAndImageViewer } from "./AttachmentAndImageViewer.jsx";
import { useAttachmentViewer } from "./AttachmentAndImageViewer.jsx";
import { useViewableImageProps } from "./AttachmentAndImageViewer.jsx";
import { ATTACHMENT_REF_TYPE } from "./AttachmentReferenceResolver.jsx";
import { joinClassNames, getProviderTools } from "../ChatUtilities.jsx";
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.jsx";
import { toast } from "react-hot-toast";
import { PROVIDER_TOOL_CALL_RESULT_TYPE } from "../providers/ProviderToolConstants.jsx";
function ArtifactCardsAndSearchSources({ plugin, version, onClick }) {
  let { _: _ } = useLingui(),
    isMissing = !plugin?.hideUsageInUserConversation,
    title =
      (isMissing && plugin?.title) ||
      _({
        id: "xdkqLV",
      }),
    { versionNumber, versionCount } = version || {};
  return (
    <button
      data-element-id="artifact-card-button"
      type="button"
      onClick={onClick}
      className="flex w-72 max-w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 text-start text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white/25 dark:hover:bg-white/10"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400">
        {isMissing ? (
          <PluginIcon plugin={plugin} size="regular" />
        ) : (
          <ModularGridIcon className="h-6 w-6" />
        )}
      </span>
      <Text minZero grow>
        <Text
          block
          truncate
          scale="sm"
          weight="medium"
          className="leading-5"
          title={title}
        >
          {title}
        </Text>
        <Text
          mt="0.5"
          block
          truncate
          scale="xs"
          className="leading-5"
          tone="soft"
        >
          {versionCount > 1 ? (
            <Trans
              id="_cGBKt"
              values={{
                versionNumber,
              }}
            />
          ) : (
            <Trans id="xKObok" />
          )}
        </Text>
      </Text>
      <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
    </button>
  );
}
function ResponseTruncatedNotice({ message, reason = "answer" }) {
  let value,
    value2,
    items,
    value3 = (
      <li key="raise-max-tokens">
        <Trans id="cCnpv8" />
      </li>
    ),
    value4 = (
      <li key="split-task">
        <Trans id="u2ZV2Q" />
      </li>
    ),
    value5 = (
      <li key="lower-thinking-effort">
        <Trans id="F1aTJW" />
      </li>
    ),
    value6 = (
      <li key="shorten-chat">
        <Trans id="y7CPvF" />
      </li>
    ),
    value7 = (
      <li key="check-custom-model">
        <Trans id="mYZR41" />
      </li>
    );
  if (reason === "thinking") {
    value = <Trans id="g-iCag" />;
    value2 = <Trans id="XhadCl" />;
    items = [value5, value4, value3];
  } else if (reason === "no-answer") {
    value = <Trans id="zmpPL5" />;
    value2 = <Trans id="9UdA2t" />;
    items = [
      <li key="smaller-parts">
        <Trans id="rTxxHg" />
      </li>,
      value3,
      value5,
    ];
  } else if (reason === "context-window") {
    value = <Trans id="G7m68n" />;
    value2 = <Trans id="THWO8g" />;
    items = [value6, value7];
  } else {
    value = <Trans id="N0L0Vs" />;
    value2 = <Trans id="4vYsz2" />;
    items = [
      <li key="continue">
        <Trans id="AfZ3Pv" />
      </li>,
      value3,
      value4,
      <li key="long-chat">
        <Trans id="lLfLic" />
      </li>,
      value7,
    ];
  }
  return (
    <Stack className="text-yellow-600" textSize="xs" my="4" textAlign="start">
      {message ? <div className="my-2 text-red-500">{message}</div> : null}
      <Stack weight="semibold" my="2">
        <WarningIcon className="inline-block me-1 w-4 h-4" />
        {value}
      </Stack>
      <div>{value2}</div>
      <div>
        <Stack weight="semibold" my="2">
          <Trans id="PfQA36" />:
        </Stack>
        <ul className="list-decimal ps-4">{items}</ul>
      </div>
    </Stack>
  );
}
class ArtifactErrorBoundary extends React.default.Component {
  constructor(value) {
    super(value);
    this.state = {
      hasError: false,
    };
  }
  static getDerivedStateFromError(value) {
    return {
      hasError: true,
    };
  }
  componentDidCatch(value, value2) {
    console.error("render error", value, value2);
  }
  render() {
    return this.state.hasError ? (
      <div className="text-red-500 font-semibold text-sm bg-red-50 border-red-200 rounded-md p-4">
        <Trans id="8fAjC9" />
      </div>
    ) : (
      this.props.children
    );
  }
}
function u(...args) {
  return args.filter(Boolean).join(" ");
}
function getHostname(text) {
  if (typeof text != "string" || !text.trim()) return "";
  try {
    return new URL(text).hostname || "";
  } catch (error) {
    let match = text.trim().match(/^https?:\/\/([^/]+)/i);
    return match?.[1] || "";
  }
}
import { WebSearchSourcesListView } from "./ArtifactCardsAndSearchSourcesParts/WebSearchSourcesListView.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { IconTile } from "../components/common/IconTile.jsx";
function SearchSourcesPopover({
  containerRef,
  webSearchSources,
  fileAttachments,
}) {
  let [record, setRecord] = React.useState({
      visible: false,
      x: 0,
      y: 0,
      openAbove: false,
      sources: [],
      file: null,
      popupType: null,
    }),
    ref = React.useRef(null),
    handleMouseLeave = React.useCallback(() => {
      setRecord((previousRecord) => ({
        ...previousRecord,
        visible: false,
      }));
    }, []),
    callback = React.useCallback(() => {
      ref.current && clearTimeout(ref.current);
      ref.current = setTimeout(() => {
        handleMouseLeave();
      }, 150);
    }, [handleMouseLeave]),
    handleMouseEnter = React.useCallback(() => {
      if (ref.current) {
        clearTimeout(ref.current);
        ref.current = null;
      }
    }, []);
  React.useEffect(
    () => () => {
      ref.current && clearTimeout(ref.current);
    },
    [],
  );
  let callback2 = React.useCallback((value) => {
    let rect = value.getBoundingClientRect(),
      innerWidth = window.innerWidth,
      innerHeight = window.innerHeight,
      left = rect.left;
    left + 320 > innerWidth - 16 && (left = innerWidth - 320 - 16);
    left < 16 && (left = 16);
    let amount = innerHeight - rect.bottom,
      top = rect.top,
      matches = amount < 280 && top > amount;
    return {
      x: left,
      y: matches ? rect.top : rect.bottom + 4,
      openAbove: matches,
    };
  }, []);
  return (React.useEffect(() => {
    let current = containerRef.current;
    if (!current) return;
    let handleMouseover = (event) => {
        let element = event.target.closest("[data-source-indices]");
        if (element) {
          handleMouseEnter();
          let filtered = element
            .getAttribute("data-source-indices")
            .split(",")
            .map((item) => parseInt(item, 10))
            .filter((item) => !isNaN(item))
            .map((item) => webSearchSources[item])
            .filter(Boolean);
          if (filtered.length) {
            let { x: value, y: value2, openAbove } = callback2(element);
            setRecord({
              visible: true,
              x: value,
              y: value2,
              openAbove,
              sources: filtered,
              file: null,
              popupType: "webSearch",
            });
          }
          return;
        }
        let element2 = event.target.closest("[data-file-index]");
        if (element2) {
          handleMouseEnter();
          let int = parseInt(element2.getAttribute("data-file-index"), 10),
            items = Array.isArray(fileAttachments) ? fileAttachments : [],
            item = !isNaN(int) && int >= 0 ? items[int] : null;
          if (item) {
            let { x: value, y: value2, openAbove } = callback2(element2);
            setRecord({
              visible: true,
              x: value,
              y: value2,
              openAbove,
              sources: [],
              file: item,
              popupType: "file",
            });
          }
        }
      },
      handleMouseout = (event) => {
        let element = event.target.closest("[data-source-indices]"),
          element2 = event.target.closest("[data-file-index]");
        (element || element2) && callback();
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
    callback,
    callback2,
    containerRef,
  ]),
  record.visible &&
    ((record.popupType === "webSearch" && record.sources.length > 0) ||
      (record.popupType === "file" && record.file))) ? (
    <div
      id="annotation-popup"
      className="fixed z-50 flex flex-col"
      style={{
        left: record.x,
        ...(record.openAbove
          ? {
              bottom: window.innerHeight - record.y + 4,
            }
          : {
              top: record.y - 8,
            }),
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {record.openAbove ? null : <div className="h-2" />}
      <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg border border-gray-200 dark:border-zinc-700 p-2 max-w-sm w-80 max-h-64 overflow-y-auto">
        {record.popupType === "webSearch" ? (
          <WebSearchSourcesListView sources={record.sources} compact={true} />
        ) : null}
        {record.popupType === "file" && record.file ? (
          <AttachmentAndImageViewer
            previewImage={false}
            fullWidth={true}
            attachmentFile={
              record.file.attachmentFile || {
                type: "tm_blob_file",
                metadata: {
                  name: record.file.fileName || "File",
                },
              }
            }
            showPasteAsText={false}
          />
        ) : null}
      </div>
      {record.openAbove ? <div className="h-2" /> : null}
    </div>
  ) : null;
}
function ArtifactCards({ cards, title }) {
  let { attachmentRegistry } = useAttachmentViewer(),
    { getImageProps } = useViewableImageProps(),
    filtered = cards
      .map((card) =>
        ((value, value2) => {
          if (value?.type !== ATTACHMENT_REF_TYPE) return value;
          let value2Entry = value2?.[value.id];
          return value2Entry
            ? {
                ...value2Entry,
                image: value.image,
              }
            : null;
        })(card, attachmentRegistry),
      )
      .filter(Boolean),
    callback = ({ card, src }) =>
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
        <Stack textSize="sm" className="text-gray-500" weight="semibold" mb="2">
          {title}
        </Stack>
      )}
      <Stack
        layout="row"
        align="start"
        justify="start"
        gap="2"
        fullWidth
        py="2"
        overflow="auto"
        className="max-w-full no-scrollbar fade-right-edge ps-[2px]"
      >
        {filtered.map((item, index) => {
          var value;
          let text;
          value =
            item.type === "image" ? (
              <img
                src={item.image?.url}
                alt={item.image?.alt}
                data-element-id="plugin-response-card-image"
                {...callback({
                  card: item,
                  src: item.image?.url,
                })}
              />
            ) : item.type === "tm_image_file" ? (
              <div className="h-[100px]">
                <AttachmentBlobUrlHook attachment={item}>
                  {({ blobURL }) => (
                    <img
                      src={blobURL || item.metadata?.base64}
                      alt={item.image?.alt}
                      data-element-id="plugin-response-card-image"
                      {...callback({
                        card: item,
                        src: blobURL || item.metadata?.base64,
                      })}
                    />
                  )}
                </AttachmentBlobUrlHook>
              </div>
            ) : (
              <ReactJsxRuntime.Fragment>
                {item.icon ? (
                  <img src={item.icon} className="w-8 h-8 m-0 rounded-md" />
                ) : null}
                <Stack truncate>
                  <Stack weight="semibold" truncate>
                    {item.title}
                  </Stack>
                  <Stack className="text-gray-500" textSize="xs" truncate>
                    {item.description}
                  </Stack>
                </Stack>
              </ReactJsxRuntime.Fragment>
            );
          text =
            item.type === "image" || item.type === "tm_image_file"
              ? "shrink-0 overflow-hidden"
              : "p-2";
          return IsHttpUrl(item.link) ? (
            <a
              data-element-id="plugins-response-card-link"
              data-element-key={item.id || item.link}
              className={joinClassNames(
                "rounded-md shadow bg-white dark:bg-gray-700 max-w-[300px] flex items-center justify-start gap-2 no-underline font-normal hover:bg-gray-50 dark:hover:bg-gray-600 hover:shadow-md transition-all",
                text,
              )}
              href={item.link}
              target="_blank"
              rel="noreferrer noopener"
              key={item.id || index}
            >
              {value}
            </a>
          ) : (
            <div
              data-element-id="plugins-response-card-item"
              data-element-key={
                item.id || item.image?.url || item.metadata?.name
              }
              className={joinClassNames(
                "rounded-md shadow bg-white dark:bg-gray-700 max-w-[450px] flex items-center justify-start gap-2",
                text,
              )}
              key={item.id || index}
            >
              {value}
            </div>
          );
        })}
      </Stack>
    </div>
  );
}
let text2 = "running";
function Component({ status }) {
  return status === "running" ? (
    <LoadingSpinner className="w-3 h-3 text-blue-500" />
  ) : status === "finished" ? (
    <CheckCircleFilledIcon className="w-3 h-3 text-green-500" />
  ) : status === "error" ? (
    <AlertCircleIcon className="w-3 h-3 text-red-500" />
  ) : null;
}
function ToolCodeBlock({ block, content }) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    code2 = block?.input?.code || "",
    text = code2.length > 100 ? `${code2.slice(0, 100)}...` : code2,
    value = Array.isArray(content)
      ? content.find(
          (item) =>
            item?.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
            item?.callID === block?.id,
        )
      : null,
    status = (({ content: content2, callID }) => {
      if (!Array.isArray(content2) || !callID) return text2;
      let found = content2.find(
        (item) =>
          item?.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
          item?.callID === callID,
      );
      if (!found) return text2;
      let output = found.output;
      return output?.stderr ? "error" : "finished";
    })({
      content,
      callID: block?.id,
    }),
    found2 =
      (getProviderTools() || []).find(
        (item) => item.providerToolID === "PROVIDER_CODE_EXECUTION",
      ) || null;
  return (
    <Stack
      data-element-id="provider-tool-call-block"
      fullWidth
      mb="2"
      key={block?.id}
    >
      <Button
        data-element-id="provider-tool-call-toggle-button"
        type="button"
        onClick={() => setFlag(!flag)}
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
          className={`w-3 h-3 text-gray-400 transition-transform ${flag ? "rotate-90 rtl:-rotate-90" : ""}`}
        />
        <IconTile>
          <PluginIcon size="extra-small" plugin={found2} />
        </IconTile>
        <Stack
          textSize="xs"
          className="text-slate-600 dark:text-slate-400"
          truncate
          fullWidth
          layout="row"
          align="center"
          justify="start"
          gap="2"
        >
          <Text weight="semibold" layout="row" gap="1">
            {found2?.title || <Trans id="tyxkc0" />}
            <Component status={status} />
          </Text>
          {flag ? null : (
            <code
              style={{
                fontFeatureSettings: "tnum",
                fontVariantNumeric: "tabular-nums",
              }}
              className="italic truncate"
            >
              {text}
            </code>
          )}
        </Stack>
      </Button>
      {flag ? (
        <Stack mt="2" className="ms-5" position="relative">
          <button
            data-element-id="provider-tool-call-copy-button"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              navigator.clipboard.writeText(code2);
              toast.success(
                _({
                  id: "PiH3UR",
                }),
              );
            }}
            className="absolute top-2 end-2 p-1.5 rounded-md bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "NmPNJJ",
            })}
          >
            <ClipboardIcon className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
          <pre className="text-xs bg-gray-100 dark:bg-gray-800 p-3 pe-10 rounded-md overflow-x-auto whitespace-pre-wrap break-words">
            <code>{code2}</code>
          </pre>
          {value?.output?.stdout ? (
            <Stack mt="2">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                <Trans id="xmmt-l" />
              </div>
              <pre className="text-xs bg-gray-50 dark:bg-gray-900 p-2 rounded-md overflow-x-auto whitespace-pre-wrap break-words text-gray-700 dark:text-gray-300">
                {value.output.stdout}
              </pre>
            </Stack>
          ) : null}
          {value?.output?.stderr ? (
            <Stack mt="2">
              <Stack textSize="xs" className="text-red-500" mb="1">
                <Trans id="4BITzH" />
              </Stack>
              <pre className="text-xs bg-red-50 dark:bg-red-900/20 p-2 rounded-md overflow-x-auto whitespace-pre-wrap break-words text-red-700 dark:text-red-300">
                {value.output.stderr}
              </pre>
            </Stack>
          ) : null}
        </Stack>
      ) : null}
    </Stack>
  );
}
export { u, getHostname };
export { ArtifactCardsAndSearchSources };
export { ResponseTruncatedNotice };
export { ArtifactErrorBoundary };
export { WebSearchSourcesListView };
export { SearchSourcesPopover };
export { ArtifactCards };
export { ToolCodeBlock };
