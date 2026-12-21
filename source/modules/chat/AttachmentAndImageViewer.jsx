import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { renderImageViewerDialog } from "./AttachmentAndImageViewerViews/ImageViewerDialog.jsx";
import { renderAttachmentItem } from "./AttachmentAndImageViewerViews/AttachmentItem.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { AttachmentBlobUrlHookApi as AttachmentBlobUrlHookApiImport } from "../attachments/AttachmentBlobUrlHook.jsx";
import { AttachmentTypeIconApi as AttachmentTypeIconApiImport } from "../attachments/AttachmentTypeIcon.jsx";
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  N: HeadlessuiReactPackage["Dialog"],
  A: HeadlessuiReactPackage["DialogBackdrop"],
  X: HeadlessuiReactPackage["DialogPanel"],
  F: HeadlessuiReactPackage["DialogTitle"]
};
import * as HeadlessuiReactPackage2 from "@headlessui/react";
const HeadlessuiReactImport2 = {
  I: HeadlessuiReactPackage2["Transition"],
  p: HeadlessuiReactPackage2["TransitionChild"]
};
import { AttachmentBlobUrlHookSection1 as AttachmentBlobUrlHookSection1Import } from "../attachments/AttachmentBlobUrlHook.jsx";
import { DownloadIconApi as DownloadIconApiImport } from "../icons/DownloadIcon.jsx";
import { MinusIconApi as MinusIconApiImport } from "../icons/MinusIcon.jsx";
import { ChatStorageSection13 as ChatStorageSection13Import } from "../ChatStorage.jsx";
import { CloseIconApi as CloseIconApiImport } from "../icons/CloseIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { EditPencilIconApi as EditPencilIconApiImport } from "../icons/EditPencilIcon.jsx";
import { ChevronRightIconApi as ChevronRightIconApiImport } from "../icons/ChevronRightIcon.jsx";
import { WarningTriangleIconApi as WarningTriangleIconApiImport } from "../icons/WarningTriangleIcon.jsx";
import { AttachmentReferenceResolverApi as AttachmentReferenceResolverApiImport } from "./AttachmentReferenceResolver.jsx";
import { FileFormatAndMimeUtilitiesApi as FileFormatAndMimeUtilitiesApiImport } from "../attachments/FileFormatAndMimeUtilities.jsx";
let AttachmentAndImageViewerSection4;
let AttachmentAndImageViewerSection3;
let AttachmentAndImageViewerSection2;
let AttachmentAndImageViewerSection1;
let AttachmentAndImageViewerApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var ReactHotToast = ReactHotToastImport;
var React = ReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var AttachmentBlobUrlHookApi = AttachmentBlobUrlHookApiImport;
var AttachmentTypeIconApi = AttachmentTypeIconApiImport;
function ProgressNameView({
  progress,
  name,
  borderRadius = 8
}) {
  let n = Math.min(100, Math.max(0, 100 * progress));
  return <svg className={"pointer-events-none absolute inset-0 z-10 h-full w-full"} role={"progressbar"} aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(n)} fill={"none"}>
      {[<rect x={"0.75"} y={"0.75"} width={"calc(100% - 1.5px)"} height={"calc(100% - 1.5px)"} rx={borderRadius - 0.75} strokeWidth={"1.5"} className={"stroke-slate-300 dark:stroke-slate-600"} />, n > 0 ? <rect x={"0.75"} y={"0.75"} width={"calc(100% - 1.5px)"} height={"calc(100% - 1.5px)"} rx={borderRadius - 0.75} pathLength={"100"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeDasharray={"100"} strokeDashoffset={100 - n} className={"stroke-blue-500 transition-[stroke-dashoffset] duration-200 ease-out motion-reduce:transition-none dark:stroke-blue-400"} /> : null]}
    </svg>;
}
let c = (0, React.createContext)({
  attachmentRegistry: {}
});
let d = () => (0, React.useContext)(c);
AttachmentAndImageViewerSection4 = {
  U: function ({
    attachmentRegistry,
    onViewAttachment,
    onViewImage,
    children
  }) {
    let s = (0, React.useMemo)(() => ({
      attachmentRegistry: attachmentRegistry || {},
      onViewAttachment,
      onViewImage
    }), [attachmentRegistry, onViewAttachment, onViewImage]);
    return <c.Provider value={s}>{children}</c.Provider>;
  },
  B: d
};
var HeadlessuiReact = HeadlessuiReactImport;
var HeadlessuiReact2 = HeadlessuiReactImport2;
var AttachmentBlobUrlHookSection1 = AttachmentBlobUrlHookSection1Import;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...n
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...n}>
      {[<path d={"M8 7.25V2.75C8 2.33579 7.66421 2 7.25 2C6.83579 2 6.5 2.33579 6.5 2.75V5.43934L3.28033 2.21967C2.98744 1.92678 2.51256 1.92678 2.21967 2.21967C1.92678 2.51256 1.92678 2.98744 2.21967 3.28033L5.43934 6.5H2.75C2.33579 6.5 2 6.83579 2 7.25C2 7.66421 2.33579 8 2.75 8H7.25C7.35169 8 7.44866 7.97976 7.53709 7.94309C7.62555 7.90649 7.70842 7.85224 7.78033 7.78033C7.85224 7.70842 7.90649 7.62555 7.94309 7.53709C7.97976 7.44866 8 7.35169 8 7.25Z"} fill={"currentColor"} />, <path d={"M10.4629 10.0569C10.5513 10.0202 10.6483 10 10.75 10H15.25C15.6642 10 16 10.3358 16 10.75C16 11.1642 15.6642 11.5 15.25 11.5H12.5607L15.7803 14.7197C16.0732 15.0126 16.0732 15.4874 15.7803 15.7803C15.4874 16.0732 15.0126 16.0732 14.7197 15.7803L11.5 12.5607V15.25C11.5 15.6642 11.1642 16 10.75 16C10.3358 16 10 15.6642 10 15.25V10.75C10 10.5454 10.0819 10.3599 10.2148 10.2246C10.218 10.2213 10.2213 10.218 10.2246 10.2148C10.2953 10.1453 10.3765 10.0927 10.4629 10.0569Z"} fill={"currentColor"} />]}
    </svg>;
}
AttachmentAndImageViewerSection3 = {
  f: WidthHeightView
};
var DownloadIconApi = DownloadIconApiImport;
var MinusIconApi = MinusIconApiImport;
var ChatStorageSection13 = ChatStorageSection13Import;
var CloseIconApi = CloseIconApiImport;
let b = {
  scale: 1,
  x: 0,
  y: 0
};
let k = (e, t, r) => Math.min(r, Math.max(t, e));
function v({
  view,
  scale,
  point
}) {
  let a = k(scale, 1, 8),
    n = a / view.scale;
  return {
    scale: a,
    x: point.x - (point.x - view.x) * n,
    y: point.y - (point.y - view.y) * n
  };
}
function j({
  view,
  imageSize,
  stageSize
}) {
  let a = Math.max(0, (imageSize.width * view.scale - stageSize.width) / 2),
    n = Math.max(0, (imageSize.height * view.scale - stageSize.height) / 2);
  return {
    ...view,
    x: k(view.x, -a, a),
    y: k(view.y, -n, n)
  };
}
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let L = "!cursor-zoom-in";
let C = "h-[18px] w-[18px]";
let N = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 active:bg-white/25 disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
let R = (e, t) => Math.hypot(e.x - t.x, e.y - t.y);
let U = (e, t) => ({
  x: (e.x + t.x) / 2,
  y: (e.y + t.y) / 2
});
async function handleSrcName({
  src,
  name
}) {
  try {
    let r = await fetch(src);
    if (!r.ok) throw Error(`HTTP ${r.status}`);
    let a = URL.createObjectURL(await r.blob()),
      n = document.createElement("a");
    n.href = a, n.download = name || "image", document.body.appendChild(n), n.click(), n.remove(), URL.revokeObjectURL(a);
  } catch (error) {
    console.warn("Failed to download image, opening it instead:", error), window.open(src, "_blank", "noopener,noreferrer");
  }
}
function z() {
  let {
      _: e
    } = (0, LinguiReact.z)(),
    {
      onViewImage
    } = d(),
    a = !!onViewImage;
  return {
    getImageProps: ({
      src,
      alt,
      name,
      className,
      enabled = true
    }) => {
      if (!a || !enabled || !src) return {
        className
      };
      let o = alt || name;
      return {
        role: "button",
        tabIndex: 0,
        "aria-label": o ? e({
          id: "W3w_Rf",
          values: {
            label: o
          }
        }) : e({
          id: "H-aVcy"
        }),
        "aria-haspopup": "dialog",
        className: (0, ChatUtilitiesApi.joinClassNames)(className, L),
        onClick: e => {
          e.stopPropagation(), onViewImage({
            src,
            alt,
            name
          });
        },
        onKeyDown: e => {
          ("Enter" === e.key || " " === e.key) && (e.preventDefault(), onViewImage({
            src,
            alt,
            name
          }));
        }
      };
    }
  };
}
AttachmentAndImageViewerSection2 = {
  H: N,
  Q: C,
  X: L,
  U: function ({
    attachment,
    src,
    alt = attachment?.metadata?.alt,
    name = attachment?.metadata?.name,
    imageClassName,
    onClose
  }) {
    let {
        _: d
      } = (0, LinguiReact.z)(),
      {
        blobURL,
        loading
      } = (0, AttachmentBlobUrlHookSection1.f)(attachment),
      z = attachment ? blobURL || attachment.metadata?.base64 : src,
      B = !loading && !z,
      divRef = (0, React.useRef)(null),
      imgRef = (0, React.useRef)(null),
      S = (0, React.useRef)(new Map()),
      I = (0, React.useRef)(null),
      D = (0, React.useRef)(null),
      [_, T] = (0, React.useState)(b),
      [O, A] = (0, React.useState)(false),
      [H, P] = (0, React.useState)(false),
      [V, $] = (0, React.useState)("loading"),
      [F, K] = (0, React.useState)(false),
      [show, setShow] = (0, React.useState)(true),
      X = (0, React.useCallback)(() => setShow(false), []),
      Y = name || alt || d({
        id: "hG89Ed"
      }),
      Q = _.scale > 1,
      q = (0, React.useCallback)(({
        clientX,
        clientY
      }) => {
        let r = divRef.current.getBoundingClientRect();
        return {
          x: clientX - r.left - r.width / 2,
          y: clientY - r.top - r.height / 2
        };
      }, []),
      J = (0, React.useCallback)(({
        nextView,
        animated
      }) => {
        let r = divRef.current,
          a = imgRef.current;
        r && a && (A(animated), T(j({
          view: nextView,
          imageSize: {
            width: a.offsetWidth,
            height: a.offsetHeight
          },
          stageSize: {
            width: r.clientWidth,
            height: r.clientHeight
          }
        })));
      }, []),
      ee = (0, React.useCallback)(e => {
        A(true), T(t => {
          let r = divRef.current,
            a = imgRef.current;
          return r && a ? j({
            view: v({
              view: t,
              scale: t.scale * e,
              point: {
                x: 0,
                y: 0
              }
            }),
            imageSize: {
              width: a.offsetWidth,
              height: a.offsetHeight
            },
            stageSize: {
              width: r.clientWidth,
              height: r.clientHeight
            }
          }) : t;
        });
      }, []),
      et = (0, React.useCallback)(() => {
        A(true), T(b);
      }, []);
    (0, React.useEffect)(() => {
      let e = e => {
          e.metaKey || e.ctrlKey || e.altKey || "loaded" === V && ("+" === e.key || "=" === e.key ? ee(1.5) : "-" === e.key ? ee(1 / 1.5) : "0" === e.key && et());
        },
        t = () => {
          A(false), T(b);
        };
      return window.addEventListener("keydown", e), window.addEventListener("resize", t), () => {
        window.removeEventListener("keydown", e), window.removeEventListener("resize", t);
      };
    }, [V, ee, et]), (0, React.useEffect)(() => {
      let e = divRef.current;
      if (!e) return;
      let t = t => {
        if (t.preventDefault(), "loaded" !== V) return;
        let r = t.ctrlKey ? 0.01 : 0.0015;
        A(false), T(a => {
          let n = imgRef.current;
          return n ? j({
            view: v({
              view: a,
              scale: a.scale * Math.exp(-t.deltaY * r),
              point: q(t)
            }),
            imageSize: {
              width: n.offsetWidth,
              height: n.offsetHeight
            },
            stageSize: {
              width: e.clientWidth,
              height: e.clientHeight
            }
          }) : a;
        });
      };
      return e.addEventListener("wheel", t, {
        passive: false
      }), () => e.removeEventListener("wheel", t);
    }, [V, q]);
    let er = () => {
        let e = [...S.current.values()];
        1 === e.length ? I.current = {
          type: "pan",
          start: e[0],
          startView: _
        } : 2 === e.length ? I.current = {
          type: "pinch",
          startDistance: R(e[0], e[1]),
          startMidpoint: U(e[0], e[1]),
          startView: _
        } : I.current = null;
      },
      ea = e => {
        if (!S.current.has(e.pointerId)) return;
        let t = I.current?.tap;
        S.current.delete(e.pointerId), P(false), er(), "pointerup" === e.type && t && !t.moved && (({
          event,
          tap
        }) => {
          let {
            point
          } = tap;
          if (!tap.onImage) return X();
          let a = () => J({
            nextView: v({
              view: _,
              scale: 2.5,
              point
            }),
            animated: true
          });
          if ("mouse" === event.pointerType && !Q) {
            D.current = null, a();
            return;
          }
          let n = D.current;
          if (!(n && event.timeStamp - n.time < 300 && 24 > R(n.point, point))) {
            D.current = {
              time: event.timeStamp,
              point
            };
            return;
          }
          D.current = null, Q ? et() : a();
        })({
          event: e,
          tap: t
        });
      };
    return renderImageViewerDialog({
      HeadlessuiReact2,
      show,
      onClose,
      HeadlessuiReact,
      X,
      Y,
      d,
      ee,
      V,
      Q,
      N,
      MinusIconApi,
      C,
      _,
      ChatStorageSection13,
      et,
      WidthHeightView,
      K,
      handleSrcName,
      z,
      name,
      F,
      LoadingSpinnerApi,
      DownloadIconApi,
      CloseIconApi,
      divRef,
      q,
      S,
      er,
      I,
      imgRef,
      R,
      P,
      J,
      U,
      v,
      ea,
      B,
      LinguiReact,
      alt,
      $,
      O,
      ChatUtilitiesApi,
      imageClassName,
      H
    });
  }
}, AttachmentAndImageViewerSection1 = {
  f: z
};
var EditPencilIconApi = EditPencilIconApiImport;
var ChevronRightIconApi = ChevronRightIconApiImport;
var WarningTriangleIconApi = WarningTriangleIconApiImport;
var AttachmentReferenceResolverApi = AttachmentReferenceResolverApiImport;
var FileFormatAndMimeUtilitiesApi = FileFormatAndMimeUtilitiesApiImport;
AttachmentAndImageViewerApi = {
  f: function ({
    attachmentFile,
    onRemove,
    onPasteAsText,
    onRename,
    showPasteAsText = true,
    showDownload = false,
    fullWidth = false,
    previewImage = true,
    allowPreview = true,
    loading,
    uploadProgress,
    model,
    showEstimatedCost,
    modelInfo,
    showError
  }) {
    let {
        _: R
      } = (0, LinguiReact.z)(),
      {
        onViewAttachment
      } = d(),
      {
        getImageProps
      } = z(),
      [D, _] = (0, React.useState)(false),
      [T, O] = (0, React.useState)(""),
      inputRef = (0, React.useRef)(null),
      H = (0, FileFormatAndMimeUtilitiesApi.F)(attachmentFile),
      P = (0, FileFormatAndMimeUtilitiesApi.E)(attachmentFile),
      V = attachmentFile.metadata?.name || (P ? R({
        id: "kH-aRv"
      }) : R({
        id: "UY1vmE"
      })),
      $ = attachmentFile.metadata || {},
      F = Number.isFinite(uploadProgress);
    (0, React.useEffect)(() => {
      D && inputRef.current && (inputRef.current.focus(), inputRef.current.select());
    }, [D]);
    let K = () => {
        O(attachmentFile.metadata?.name || "clipboard.txt"), _(true);
      },
      G = () => {
        let t = T.trim();
        t && t !== attachmentFile.metadata?.name && onRename?.(t), _(false);
      },
      Z = e => {
        "Enter" === e.key ? (e.preventDefault(), G()) : "Escape" === e.key && _(false);
      },
      X = async ({
        blobURL
      }) => {
        let r = blobURL || $.base64;
        if (!r && !attachmentFile.text) return;
        let n = $.name || "download";
        try {
          let t;
          if (r) {
            let e = await fetch(r);
            t = await e.blob();
          } else t = new Blob([attachmentFile.text], {
            type: "text/plain"
          });
          let a = URL.createObjectURL(t),
            i = document.createElement("a");
          i.href = a, i.download = n, document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(a);
        } catch (error) {
          console.error("Download failed:", error), ReactHotToast.c.error(R({
            id: "Vf3hej"
          }));
        }
      },
      Y = (0, React.useMemo)(() => attachmentFile?.metadata?.estimatedTokens && model && showEstimatedCost ? (0, ChatUtilitiesApi.hc)(attachmentFile.metadata.estimatedTokens, model, modelInfo) : 0, [attachmentFile?.metadata?.estimatedTokens, model, showEstimatedCost, modelInfo]),
      Q = ({
        blobURL,
        error,
        loading: s
      }) => {
        let d = blobURL || $.base64 || attachmentFile.image_url?.url;
        if (P && previewImage && !error) return <div data-element-id={"attachment-item"} data-element-key={attachmentFile.id || $.localBlobID} className={"group/attachment relative isolate flex h-[60px] max-w-full items-center"}>
              {[<div className={"h-full overflow-hidden rounded-[8px] border border-slate-200 dark:border-slate-700"}>
                  {s && !d ? <div className={"h-full w-[60px] bg-slate-100 dark:bg-white/10"} /> : <img src={d} alt={$.alt || V} {...getImageProps({
              src: d,
              alt: $.alt,
              name: V,
              className: "h-full w-auto min-w-[60px] object-cover",
              enabled: allowPreview && !loading
            })} />}
                </div>, loading ? <ReactJsxRuntime.Fragment>
                    {[<div className={"absolute inset-0 z-10 flex items-center justify-center rounded-[8px] bg-slate-900/50 text-white"}>
                        {<LoadingSpinner />}
                      </div>, F ? <ProgressNameView progress={uploadProgress} name={V} /> : null]}
                  </ReactJsxRuntime.Fragment> : null, onRemove ? <button data-element-id={"attachment-remove-button"} type={"button"} onClick={onRemove} aria-label={R({
            id: "HLazKQ",
            values: {
              name: V
            }
          })} className={"absolute -end-2 -top-2 z-20 rounded-full border border-slate-200 bg-white p-1 text-slate-500 shadow-sm transition-opacity hover:bg-slate-100 focus-visible:opacity-100 md:opacity-0 md:group-hover/attachment:opacity-100 md:group-focus-within/attachment:opacity-100 dark:border-slate-700 dark:bg-zinc-900 dark:text-slate-400 dark:hover:bg-zinc-800"}>
                    {<CloseIcon className={"h-3.5 w-3.5"} />}
                  </button> : null, showError ? <span className={"absolute bottom-0 end-0 z-20 rounded-full bg-white p-0.5 text-amber-500 dark:bg-zinc-900"} data-tooltip-id={"global"} data-tooltip-content={R({
            id: "YAbrGo"
          })}>
                    {<WarningTriangleIcon className={"h-4 w-4"} />}
                  </span> : null]}
            </div>;
        let j = !error && (P && previewImage ? d : $.thumbnailBase64),
          C = allowPreview && !!onViewAttachment && !loading && !s && !D,
          z = attachmentFile.type === AttachmentReferenceResolverApi.U ? R({
            id: "3GIdrp"
          }) : R({
            id: "LF5Gc3"
          });
        return renderAttachmentItem({
          attachmentFile,
          $,
          ChatUtilitiesApi,
          fullWidth,
          C,
          loading,
          F,
          ProgressNameView,
          uploadProgress,
          V,
          R,
          onViewAttachment,
          LoadingSpinnerApi,
          error,
          WarningTriangleIconApi,
          j,
          P,
          AttachmentTypeIconApi,
          D,
          inputRef,
          T,
          O,
          G,
          Z,
          onRename,
          K,
          EditPencilIconApi,
          showDownload,
          X,
          blobURL,
          DownloadIconApi,
          showPasteAsText,
          onPasteAsText,
          LinguiReact,
          z,
          ReactJsxRuntime,
          H,
          showEstimatedCost,
          Y,
          showError,
          ChevronRightIconApi,
          onRemove,
          CloseIconApi
        });
      };
    return "image_url" === attachmentFile.type ? Q({
      blobURL: attachmentFile.image_url?.url
    }) : <AttachmentBlobUrlHookApi.f attachment={attachmentFile} passErrorToChildren={true} renderWhileLoading={true}>
        {Q}
      </AttachmentBlobUrlHookApi.f>;
  }
};
export { AttachmentAndImageViewerApi, AttachmentAndImageViewerSection1, AttachmentAndImageViewerSection2, AttachmentAndImageViewerSection3, AttachmentAndImageViewerSection4 };
