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
  let { _: o } = useLingui(),
    d = !plugin?.hideUsageInUserConversation,
    c =
      (d && plugin?.title) ||
      o({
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
        {d ? (
          <PluginIcon plugin={plugin} size="regular" />
        ) : (
          <ModularGridIcon className="h-6 w-6" />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span
          className="block truncate text-sm font-medium leading-5"
          title={c}
        >
          {c}
        </span>
        <span className="mt-0.5 block truncate text-xs leading-5 text-slate-500 dark:text-slate-400">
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
        </span>
      </span>
      <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
    </button>
  );
}
function ResponseTruncatedNotice({ message, reason = "answer" }) {
  let a,
    i,
    r,
    o = (
      <li key="raise-max-tokens">
        <Trans id="cCnpv8" />
      </li>
    ),
    d = (
      <li key="split-task">
        <Trans id="u2ZV2Q" />
      </li>
    ),
    c = (
      <li key="lower-thinking-effort">
        <Trans id="F1aTJW" />
      </li>
    ),
    u = (
      <li key="shorten-chat">
        <Trans id="y7CPvF" />
      </li>
    ),
    m = (
      <li key="check-custom-model">
        <Trans id="mYZR41" />
      </li>
    );
  if ("thinking" === reason) {
    a = <Trans id="g-iCag" />;
    i = <Trans id="XhadCl" />;
    r = [c, d, o];
  } else if ("no-answer" === reason) {
    a = <Trans id="zmpPL5" />;
    i = <Trans id="9UdA2t" />;
    r = [
      <li key="smaller-parts">
        <Trans id="rTxxHg" />
      </li>,
      o,
      c,
    ];
  } else if ("context-window" === reason) {
    a = <Trans id="G7m68n" />;
    i = <Trans id="THWO8g" />;
    r = [u, m];
  } else {
    a = <Trans id="N0L0Vs" />;
    i = <Trans id="4vYsz2" />;
    r = [
      <li key="continue">
        <Trans id="AfZ3Pv" />
      </li>,
      o,
      d,
      <li key="long-chat">
        <Trans id="lLfLic" />
      </li>,
      m,
    ];
  }
  return (
    <div className="text-yellow-600 text-xs my-4 text-start">
      {message ? <div className="my-2 text-red-500">{message}</div> : null}
      <div className="font-semibold my-2">
        <WarningIcon className="inline-block me-1 w-4 h-4" />
        {a}
      </div>
      <div>{i}</div>
      <div>
        <div className="font-semibold my-2">
          <Trans id="PfQA36" />:
        </div>
        <ul className="list-decimal ps-4">{r}</ul>
      </div>
    </div>
  );
}
class ArtifactErrorBoundary extends React.default.Component {
  constructor(e) {
    super(e);
    this.state = {
      hasError: false,
    };
  }
  static getDerivedStateFromError(e) {
    return {
      hasError: true,
    };
  }
  componentDidCatch(e, t) {
    console.error("render error", e, t);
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
function u(...e) {
  return e.filter(Boolean).join(" ");
}
function getHostname(e) {
  if ("string" != typeof e || !e.trim()) return "";
  try {
    return new URL(e).hostname || "";
  } catch (error) {
    let t = e.trim().match(/^https?:\/\/([^/]+)/i);
    return t?.[1] || "";
  }
}
import { WebSearchSourcesListView } from "./ArtifactCardsAndSearchSourcesParts/WebSearchSourcesListView.jsx";
function SearchSourcesPopover({
  containerRef,
  webSearchSources,
  fileAttachments,
}) {
  let [a, i] = React.useState({
      visible: false,
      x: 0,
      y: 0,
      openAbove: false,
      sources: [],
      file: null,
      popupType: null,
    }),
    l = React.useRef(null),
    o = React.useCallback(() => {
      i((e) => ({
        ...e,
        visible: false,
      }));
    }, []),
    d = React.useCallback(() => {
      l.current && clearTimeout(l.current);
      l.current = setTimeout(() => {
        o();
      }, 150);
    }, [o]),
    c = React.useCallback(() => {
      if (l.current) {
        clearTimeout(l.current);
        l.current = null;
      }
    }, []);
  React.useEffect(
    () => () => {
      l.current && clearTimeout(l.current);
    },
    [],
  );
  let u = React.useCallback((e) => {
    let t = e.getBoundingClientRect(),
      innerWidth = window.innerWidth,
      innerHeight = window.innerHeight,
      left = t.left;
    left + 320 > innerWidth - 16 && (left = innerWidth - 320 - 16);
    left < 16 && (left = 16);
    let i = innerHeight - t.bottom,
      l = t.top,
      r = i < 280 && l > i;
    return {
      x: left,
      y: r ? t.top : t.bottom + 4,
      openAbove: r,
    };
  }, []);
  return (React.useEffect(() => {
    let t = containerRef.current;
    if (!t) return;
    let a = (e) => {
        let t = e.target.closest("[data-source-indices]");
        if (t) {
          c();
          let e = t
            .getAttribute("data-source-indices")
            .split(",")
            .map((e) => parseInt(e, 10))
            .filter((e) => !isNaN(e))
            .map((e) => webSearchSources[e])
            .filter(Boolean);
          if (e.length) {
            let { x: n, y: s, openAbove } = u(t);
            i({
              visible: true,
              x: n,
              y: s,
              openAbove,
              sources: e,
              file: null,
              popupType: "webSearch",
            });
          }
          return;
        }
        let a = e.target.closest("[data-file-index]");
        if (a) {
          c();
          let e = parseInt(a.getAttribute("data-file-index"), 10),
            t = Array.isArray(fileAttachments) ? fileAttachments : [],
            n = !isNaN(e) && e >= 0 ? t[e] : null;
          if (n) {
            let { x: e, y: t, openAbove } = u(a);
            i({
              visible: true,
              x: e,
              y: t,
              openAbove,
              sources: [],
              file: n,
              popupType: "file",
            });
          }
        }
      },
      l = (e) => {
        let t = e.target.closest("[data-source-indices]"),
          n = e.target.closest("[data-file-index]");
        (t || n) && d();
      };
    t.addEventListener("mouseover", a);
    t.addEventListener("mouseout", l);
    return () => {
      t.removeEventListener("mouseover", a);
      t.removeEventListener("mouseout", l);
    };
  }, [webSearchSources, fileAttachments, c, d, u, containerRef]),
  a.visible &&
    (("webSearch" === a.popupType && a.sources.length > 0) ||
      ("file" === a.popupType && a.file))) ? (
    <div
      id="annotation-popup"
      className="fixed z-50 flex flex-col"
      style={{
        left: a.x,
        ...(a.openAbove
          ? {
              bottom: window.innerHeight - a.y + 4,
            }
          : {
              top: a.y - 8,
            }),
      }}
      onMouseEnter={c}
      onMouseLeave={o}
    >
      {a.openAbove ? null : <div className="h-2" />}
      <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg border border-gray-200 dark:border-zinc-700 p-2 max-w-sm w-80 max-h-64 overflow-y-auto">
        {"webSearch" === a.popupType ? (
          <WebSearchSourcesListView sources={a.sources} compact={true} />
        ) : null}
        {"file" === a.popupType && a.file ? (
          <AttachmentAndImageViewer
            previewImage={false}
            fullWidth={true}
            attachmentFile={
              a.file.attachmentFile || {
                type: "tm_blob_file",
                metadata: {
                  name: a.file.fileName || "File",
                },
              }
            }
            showPasteAsText={false}
          />
        ) : null}
      </div>
      {a.openAbove ? <div className="h-2" /> : null}
    </div>
  ) : null;
}
function ArtifactCards({ cards, title }) {
  let { attachmentRegistry } = useAttachmentViewer(),
    { getImageProps } = useViewableImageProps(),
    i = cards
      .map((e) =>
        ((e, t) => {
          if (e?.type !== ATTACHMENT_REF_TYPE) return e;
          let n = t?.[e.id];
          return n
            ? {
                ...n,
                image: e.image,
              }
            : null;
        })(e, attachmentRegistry),
      )
      .filter(Boolean),
    l = ({ card, src }) =>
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
        <div className="text-sm text-gray-500 font-semibold mb-2">{title}</div>
      )}
      <div className="flex items-start justify-start max-w-full gap-2 w-full overflow-auto no-scrollbar fade-right-edge py-2 ps-[2px]">
        {i.map((e, n) => {
          var s;
          let a;
          s =
            "image" === e.type ? (
              <img
                src={e.image?.url}
                alt={e.image?.alt}
                data-element-id="plugin-response-card-image"
                {...l({
                  card: e,
                  src: e.image?.url,
                })}
              />
            ) : "tm_image_file" === e.type ? (
              <div className="h-[100px]">
                <AttachmentBlobUrlHook attachment={e}>
                  {({ blobURL }) => (
                    <img
                      src={blobURL || e.metadata?.base64}
                      alt={e.image?.alt}
                      data-element-id="plugin-response-card-image"
                      {...l({
                        card: e,
                        src: blobURL || e.metadata?.base64,
                      })}
                    />
                  )}
                </AttachmentBlobUrlHook>
              </div>
            ) : (
              <ReactJsxRuntime.Fragment>
                {e.icon ? (
                  <img src={e.icon} className="w-8 h-8 m-0 rounded-md" />
                ) : null}
                <div className=" truncate">
                  <div className="font-semibold truncate">{e.title}</div>
                  <div className="text-gray-500 text-xs truncate">
                    {e.description}
                  </div>
                </div>
              </ReactJsxRuntime.Fragment>
            );
          a =
            "image" === e.type || "tm_image_file" === e.type
              ? "shrink-0 overflow-hidden"
              : "p-2";
          return IsHttpUrl(e.link) ? (
            <a
              data-element-id="plugins-response-card-link"
              data-element-key={e.id || e.link}
              className={joinClassNames(
                "rounded-md shadow bg-white dark:bg-gray-700 max-w-[300px] flex items-center justify-start gap-2 no-underline font-normal hover:bg-gray-50 dark:hover:bg-gray-600 hover:shadow-md transition-all",
                a,
              )}
              href={e.link}
              target="_blank"
              rel="noreferrer noopener"
              key={e.id || n}
            >
              {s}
            </a>
          ) : (
            <div
              data-element-id="plugins-response-card-item"
              data-element-key={e.id || e.image?.url || e.metadata?.name}
              className={joinClassNames(
                "rounded-md shadow bg-white dark:bg-gray-700 max-w-[450px] flex items-center justify-start gap-2",
                a,
              )}
              key={e.id || n}
            >
              {s}
            </div>
          );
        })}
      </div>
    </div>
  );
}
let A = "running";
function C({ status }) {
  return "running" === status ? (
    <LoadingSpinner className="w-3 h-3 text-blue-500" />
  ) : "finished" === status ? (
    <CheckCircleFilledIcon className="w-3 h-3 text-green-500" />
  ) : "error" === status ? (
    <AlertCircleIcon className="w-3 h-3 text-red-500" />
  ) : null;
}
function ToolCodeBlock({ block, content }) {
  let { _: l } = useLingui(),
    [o, d] = React.useState(false),
    c = block?.input?.code || "",
    u = c.length > 100 ? `${c.slice(0, 100)}...` : c,
    m = Array.isArray(content)
      ? content.find(
          (t) =>
            t?.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
            t?.callID === block?.id,
        )
      : null,
    x = (({ content: e, callID }) => {
      if (!Array.isArray(e) || !callID) return A;
      let n = e.find(
        (e) =>
          e?.type === PROVIDER_TOOL_CALL_RESULT_TYPE && e?.callID === callID,
      );
      if (!n) return A;
      let output = n.output;
      return output?.stderr ? "error" : "finished";
    })({
      content,
      callID: block?.id,
    }),
    p =
      (getProviderTools() || []).find(
        (e) => "PROVIDER_CODE_EXECUTION" === e.providerToolID,
      ) || null;
  return (
    <div
      data-element-id="provider-tool-call-block"
      className="w-full mb-2"
      key={block?.id}
    >
      <button
        data-element-id="provider-tool-call-toggle-button"
        type="button"
        onClick={() => d(!o)}
        className="flex items-center justify-start gap-2 w-full text-start hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md p-1 -ms-1 transition-colors"
      >
        <ChevronRightIcon
          className={`w-3 h-3 text-gray-400 transition-transform ${o ? "rotate-90 rtl:-rotate-90" : ""}`}
        />
        <div className="w-5 h-5 bg-gray-200 rounded-md flex-none flex items-center justify-center text-gray-500 transition-all group dark:bg-gray-700 overflow-hidden">
          <PluginIcon size="extra-small" plugin={p} />
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-400 truncate w-full flex items-center justify-start gap-2">
          <span className="font-semibold flex items-center gap-1">
            {p?.title || <Trans id="tyxkc0" />}
            <C status={x} />
          </span>
          {o ? null : (
            <code
              style={{
                fontFeatureSettings: "tnum",
                fontVariantNumeric: "tabular-nums",
              }}
              className="italic truncate"
            >
              {u}
            </code>
          )}
        </div>
      </button>
      {o ? (
        <div className="mt-2 ms-5 relative">
          <button
            data-element-id="provider-tool-call-copy-button"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigator.clipboard.writeText(c);
              toast.success(
                l({
                  id: "PiH3UR",
                }),
              );
            }}
            className="absolute top-2 end-2 p-1.5 rounded-md bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
            data-tooltip-id="global"
            data-tooltip-content={l({
              id: "NmPNJJ",
            })}
          >
            <ClipboardIcon className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
          <pre className="text-xs bg-gray-100 dark:bg-gray-800 p-3 pe-10 rounded-md overflow-x-auto whitespace-pre-wrap break-words">
            <code>{c}</code>
          </pre>
          {m?.output?.stdout ? (
            <div className="mt-2">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                <Trans id="xmmt-l" />
              </div>
              <pre className="text-xs bg-gray-50 dark:bg-gray-900 p-2 rounded-md overflow-x-auto whitespace-pre-wrap break-words text-gray-700 dark:text-gray-300">
                {m.output.stdout}
              </pre>
            </div>
          ) : null}
          {m?.output?.stderr ? (
            <div className="mt-2">
              <div className="text-xs text-red-500 mb-1">
                <Trans id="4BITzH" />
              </div>
              <pre className="text-xs bg-red-50 dark:bg-red-900/20 p-2 rounded-md overflow-x-auto whitespace-pre-wrap break-words text-red-700 dark:text-red-300">
                {m.output.stderr}
              </pre>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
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
