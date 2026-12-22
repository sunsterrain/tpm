import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ImageViewerDialogView } from "./AttachmentAndImageViewerViews/ImageViewerDialog.jsx";
import { AttachmentItem } from "./AttachmentAndImageViewerViews/AttachmentItem.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.jsx";
import "../attachments/AttachmentTypeIcon.jsx";
import { useAttachmentBlobUrl } from "../attachments/AttachmentBlobUrlHook.jsx";
import "../icons/DownloadIcon.jsx";
import "../icons/MinusIcon.jsx";
import "../ChatStorage.jsx";
import { joinClassNames, estimatePromptCostUSD } from "../ChatUtilities.jsx";
import "../icons/EditPencilIcon.jsx";
import "../icons/ChevronRightIcon.jsx";
import { ATTACHMENT_REF_TYPE } from "./AttachmentReferenceResolver.jsx";
import {
  getFileTypeLabel,
  isImageAttachment,
} from "../attachments/FileFormatAndMimeUtilities.jsx";
import { AttachmentRemoveButton } from "../components/Attachments/AttachmentRemoveButton.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
function ProgressNameView({ progress, name, borderRadius = 8 }) {
  let number = Math.min(100, Math.max(0, 100 * progress));
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      role="progressbar"
      aria-label={name}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.floor(number)}
      fill="none"
    >
      <rect
        x="0.75"
        y="0.75"
        width="calc(100% - 1.5px)"
        height="calc(100% - 1.5px)"
        rx={borderRadius - 0.75}
        strokeWidth="1.5"
        className="stroke-slate-300 dark:stroke-slate-600"
      />
      {number > 0 ? (
        <rect
          x="0.75"
          y="0.75"
          width="calc(100% - 1.5px)"
          height="calc(100% - 1.5px)"
          rx={borderRadius - 0.75}
          pathLength="100"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="100"
          strokeDashoffset={100 - number}
          className="stroke-blue-500 transition-[stroke-dashoffset] duration-200 ease-out motion-reduce:transition-none dark:stroke-blue-400"
        />
      ) : null}
    </svg>
  );
}
let value = (0, React.createContext)({
  attachmentRegistry: {},
});
let useAttachmentViewer = () => React.useContext(value);
function AttachmentViewerProvider({
  attachmentRegistry,
  onViewAttachment,
  onViewImage,
  children,
}) {
  let value2 = React.useMemo(
    () => ({
      attachmentRegistry: attachmentRegistry || {},
      onViewAttachment,
      onViewImage,
    }),
    [attachmentRegistry, onViewAttachment, onViewImage],
  );
  return <value.Provider value={value2}>{children}</value.Provider>;
}
function CollapseDiagonalIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <path
        d="M8 7.25V2.75C8 2.33579 7.66421 2 7.25 2C6.83579 2 6.5 2.33579 6.5 2.75V5.43934L3.28033 2.21967C2.98744 1.92678 2.51256 1.92678 2.21967 2.21967C1.92678 2.51256 1.92678 2.98744 2.21967 3.28033L5.43934 6.5H2.75C2.33579 6.5 2 6.83579 2 7.25C2 7.66421 2.33579 8 2.75 8H7.25C7.35169 8 7.44866 7.97976 7.53709 7.94309C7.62555 7.90649 7.70842 7.85224 7.78033 7.78033C7.85224 7.70842 7.90649 7.62555 7.94309 7.53709C7.97976 7.44866 8 7.35169 8 7.25Z"
        fill="currentColor"
      />
      <path
        d="M10.4629 10.0569C10.5513 10.0202 10.6483 10 10.75 10H15.25C15.6642 10 16 10.3358 16 10.75C16 11.1642 15.6642 11.5 15.25 11.5H12.5607L15.7803 14.7197C16.0732 15.0126 16.0732 15.4874 15.7803 15.7803C15.4874 16.0732 15.0126 16.0732 14.7197 15.7803L11.5 12.5607V15.25C11.5 15.6642 11.1642 16 10.75 16C10.3358 16 10 15.6642 10 15.25V10.75C10 10.5454 10.0819 10.3599 10.2148 10.2246C10.218 10.2213 10.2213 10.218 10.2246 10.2148C10.2953 10.1453 10.3765 10.0927 10.4629 10.0569Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
}
let options = {
  scale: 1,
  x: 0,
  y: 0,
};
let callback = (value2, number, number2) =>
  Math.min(number2, Math.max(number, value2));
function callback2({ view, scale, point }) {
  let callbackResult = callback(scale, 1, 8),
    amount = callbackResult / view.scale;
  return {
    scale: callbackResult,
    x: point.x - (point.x - view.x) * amount,
    y: point.y - (point.y - view.y) * amount,
  };
}
function callback3({ view, imageSize, stageSize }) {
  let value2 = Math.max(
      0,
      (imageSize.width * view.scale - stageSize.width) / 2,
    ),
    value3 = Math.max(
      0,
      (imageSize.height * view.scale - stageSize.height) / 2,
    );
  return {
    ...view,
    x: callback(view.x, -value2, value2),
    y: callback(view.y, -value3, value3),
  };
}
let text = "!cursor-zoom-in";
let VIEWER_ICON_SIZE_CLASS = "h-[18px] w-[18px]";
let VIEWER_BUTTON_CLASS =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 active:bg-white/25 disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
let callback4 = (value2, value3) =>
  Math.hypot(value2.x - value3.x, value2.y - value3.y);
let callback5 = (value2, value3) => ({
  x: (value2.x + value3.x) / 2,
  y: (value2.y + value3.y) / 2,
});
async function handleSrcName({ src, name }) {
  try {
    let response = await fetch(src);
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    let objectUrl = URL.createObjectURL(await response.blob()),
      element = document.createElement("a");
    element.href = objectUrl;
    element.download = name || "image";
    document.body.appendChild(element);
    element.click();
    element.remove();
    URL.revokeObjectURL(objectUrl);
  } catch (error) {
    console.warn("Failed to download image, opening it instead:", error);
    window.open(src, "_blank", "noopener,noreferrer");
  }
}
function useViewableImageProps() {
  let { _: _ } = useLingui(),
    { onViewImage } = useAttachmentViewer(),
    isMissing = !!onViewImage;
  return {
    getImageProps: ({ src, alt, name, className, enabled = true }) => {
      if (!isMissing || !enabled || !src)
        return {
          className,
        };
      let value2 = alt || name;
      return {
        role: "button",
        tabIndex: 0,
        "aria-label": value2
          ? _({
              id: "W3w_Rf",
              values: {
                label: value2,
              },
            })
          : _({
              id: "H-aVcy",
            }),
        "aria-haspopup": "dialog",
        className: joinClassNames(className, text),
        onClick: (event) => {
          event.stopPropagation();
          onViewImage({
            src,
            alt,
            name,
          });
        },
        onKeyDown: (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onViewImage({
              src,
              alt,
              name,
            });
          }
        },
      };
    },
  };
}
function ImageViewerDialog({
  attachment,
  src,
  alt = attachment?.metadata?.alt,
  name = attachment?.metadata?.name,
  imageClassName,
  onClose,
}) {
  let { _: _10 } = useLingui(),
    { blobURL, loading } = useAttachmentBlobUrl(attachment),
    value2 = attachment ? blobURL || attachment.metadata?.base64 : src,
    isMissing = !loading && !value2,
    divRef = React.useRef(null),
    imgRef = React.useRef(null),
    ref = React.useRef(new Map()),
    ref2 = React.useRef(null),
    ref3 = React.useRef(null),
    [_, callback6] = React.useState(options),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [text2, setText2] = React.useState("loading"),
    [flag3, setFlag3] = React.useState(false),
    [show, setShow] = React.useState(true),
    callback7 = React.useCallback(() => setShow(false), []),
    value3 =
      name ||
      alt ||
      _10({
        id: "hG89Ed",
      }),
    matches = _.scale > 1,
    callback8 = React.useCallback(({ clientX, clientY }) => {
      let rect = divRef.current.getBoundingClientRect();
      return {
        x: clientX - rect.left - rect.width / 2,
        y: clientY - rect.top - rect.height / 2,
      };
    }, []),
    callback9 = React.useCallback(({ nextView, animated }) => {
      let current = divRef.current,
        current2 = imgRef.current;
      if (current && current2) {
        setFlag(animated);
        callback6(
          callback3({
            view: nextView,
            imageSize: {
              width: current2.offsetWidth,
              height: current2.offsetHeight,
            },
            stageSize: {
              width: current.clientWidth,
              height: current.clientHeight,
            },
          }),
        );
      }
    }, []),
    callback10 = React.useCallback((value4) => {
      setFlag(true);
      callback6((value5) => {
        let current = divRef.current,
          current2 = imgRef.current;
        return current && current2
          ? callback3({
              view: callback2({
                view: value5,
                scale: value5.scale * value4,
                point: {
                  x: 0,
                  y: 0,
                },
              }),
              imageSize: {
                width: current2.offsetWidth,
                height: current2.offsetHeight,
              },
              stageSize: {
                width: current.clientWidth,
                height: current.clientHeight,
              },
            })
          : value5;
      });
    }, []),
    callback11 = React.useCallback(() => {
      setFlag(true);
      callback6(options);
    }, []);
  React.useEffect(() => {
    let handleKeydown = (event) => {
        event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          (text2 === "loaded" &&
            (event.key === "+" || event.key === "="
              ? callback10(1.5)
              : event.key === "-"
                ? callback10(1 / 1.5)
                : event.key === "0" && callback11()));
      },
      handleResize = () => {
        setFlag(false);
        callback6(options);
      };
    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
      window.removeEventListener("resize", handleResize);
    };
  }, [text2, callback10, callback11]);
  React.useEffect(() => {
    let current = divRef.current;
    if (!current) return;
    let handleWheel = (event) => {
      event.preventDefault();
      if (text2 !== "loaded") return;
      let number = event.ctrlKey ? 0.01 : 0.0015;
      setFlag(false);
      callback6((value4) => {
        let current2 = imgRef.current;
        return current2
          ? callback3({
              view: callback2({
                view: value4,
                scale: value4.scale * Math.exp(-event.deltaY * number),
                point: callback8(event),
              }),
              imageSize: {
                width: current2.offsetWidth,
                height: current2.offsetHeight,
              },
              stageSize: {
                width: current.clientWidth,
                height: current.clientHeight,
              },
            })
          : value4;
      });
    };
    current.addEventListener("wheel", handleWheel, {
      passive: false,
    });
    return () => current.removeEventListener("wheel", handleWheel);
  }, [text2, callback8]);
  let callback12 = () => {
      let list = [...ref.current.values()];
      list.length === 1
        ? (ref2.current = {
            type: "pan",
            start: list[0],
            startView: _,
          })
        : list.length === 2
          ? (ref2.current = {
              type: "pinch",
              startDistance: callback4(list[0], list[1]),
              startMidpoint: callback5(list[0], list[1]),
              startView: _,
            })
          : (ref2.current = null);
    },
    helper = (value4) => {
      if (!ref.current.has(value4.pointerId)) return;
      let tap2 = ref2.current?.tap;
      ref.current.delete(value4.pointerId);
      setFlag2(false);
      callback12();
      value4.type === "pointerup" &&
        tap2 &&
        !tap2.moved &&
        (({ event, tap }) => {
          let { point } = tap;
          if (!tap.onImage) return callback7();
          let callback13 = () =>
            callback9({
              nextView: callback2({
                view: _,
                scale: 2.5,
                point,
              }),
              animated: true,
            });
          if (event.pointerType === "mouse" && !matches) {
            ref3.current = null;
            callback13();
            return;
          }
          let current = ref3.current;
          if (
            !(
              current &&
              event.timeStamp - current.time < 300 &&
              24 > callback4(current.point, point)
            )
          ) {
            ref3.current = {
              time: event.timeStamp,
              point,
            };
            return;
          }
          ref3.current = null;
          matches ? callback11() : callback13();
        })({
          event: value4,
          tap: tap2,
        });
    };
  return (
    <ImageViewerDialogView
      show={show}
      onClose={onClose}
      X={callback7}
      Y={value3}
      d={_10}
      ee={callback10}
      V={text2}
      Q={matches}
      N={VIEWER_BUTTON_CLASS}
      C={VIEWER_ICON_SIZE_CLASS}
      _={_}
      et={callback11}
      WidthHeightView={CollapseDiagonalIcon}
      K={setFlag3}
      handleSrcName={handleSrcName}
      z={value2}
      name={name}
      F={flag3}
      divRef={divRef}
      q={callback8}
      S={ref}
      er={callback12}
      I={ref2}
      imgRef={imgRef}
      R={callback4}
      P={setFlag2}
      J={callback9}
      U={callback5}
      v={callback2}
      ea={helper}
      B={isMissing}
      alt={alt}
      $={setText2}
      O={flag}
      imageClassName={imageClassName}
      H={flag2}
    />
  );
}
function AttachmentAndImageViewer({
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
  showError,
}) {
  let { _: _10 } = useLingui(),
    { onViewAttachment } = useAttachmentViewer(),
    { getImageProps } = useViewableImageProps(),
    [flag, setFlag] = React.useState(false),
    [text2, setText2] = React.useState(""),
    inputRef = React.useRef(null),
    fileTypeLabel = getFileTypeLabel(attachmentFile),
    isImageAttachmentResult = isImageAttachment(attachmentFile),
    name =
      attachmentFile.metadata?.name ||
      (isImageAttachmentResult
        ? _10({
            id: "kH-aRv",
          })
        : _10({
            id: "UY1vmE",
          })),
    metadata = attachmentFile.metadata || {},
    value2 = Number.isFinite(uploadProgress);
  React.useEffect(() => {
    if (flag && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [flag]);
  let helper = () => {
      setText2(attachmentFile.metadata?.name || "clipboard.txt");
      setFlag(true);
    },
    callback6 = () => {
      let trimmed = text2.trim();
      trimmed &&
        trimmed !== attachmentFile.metadata?.name &&
        onRename?.(trimmed);
      setFlag(false);
    },
    helper2 = (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        callback6();
      } else event.key === "Escape" && setFlag(false);
    },
    helper3 = async ({ blobURL }) => {
      let url = blobURL || metadata.base64;
      if (!url && !attachmentFile.text) return;
      let name2 = metadata.name || "download";
      try {
        let blob;
        if (url) {
          let response = await fetch(url);
          blob = await response.blob();
        } else
          blob = new Blob([attachmentFile.text], {
            type: "text/plain",
          });
        let objectUrl = URL.createObjectURL(blob),
          element = document.createElement("a");
        element.href = objectUrl;
        element.download = name2;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        URL.revokeObjectURL(objectUrl);
      } catch (error) {
        console.error("Download failed:", error);
        toast.error(
          _10({
            id: "Vf3hej",
          }),
        );
      }
    },
    value3 = React.useMemo(
      () =>
        attachmentFile?.metadata?.estimatedTokens && model && showEstimatedCost
          ? estimatePromptCostUSD(
              attachmentFile.metadata.estimatedTokens,
              model,
              modelInfo,
            )
          : 0,
      [
        attachmentFile?.metadata?.estimatedTokens,
        model,
        showEstimatedCost,
        modelInfo,
      ],
    ),
    callback7 = ({ blobURL, error, loading: loading2 }) => {
      let src = blobURL || metadata.base64 || attachmentFile.image_url?.url;
      if (isImageAttachmentResult && previewImage && !error)
        return (
          <div
            data-element-id="attachment-item"
            data-element-key={attachmentFile.id || metadata.localBlobID}
            className="group/attachment relative isolate flex h-[60px] max-w-full items-center"
          >
            <div className="h-full overflow-hidden rounded-[8px] border border-slate-200 dark:border-slate-700">
              {loading2 && !src ? (
                <div className="h-full w-[60px] bg-slate-100 dark:bg-white/10" />
              ) : (
                <img
                  src={src}
                  alt={metadata.alt || name}
                  {...getImageProps({
                    src: src,
                    alt: metadata.alt,
                    name: name,
                    className: "h-full w-auto min-w-[60px] object-cover",
                    enabled: allowPreview && !loading,
                  })}
                />
              )}
            </div>
            {loading ? (
              <ReactJsxRuntime.Fragment>
                <div className="absolute inset-0 z-10 flex items-center justify-center rounded-[8px] bg-slate-900/50 text-white">
                  <LoadingSpinner />
                </div>
                {value2 ? (
                  <ProgressNameView progress={uploadProgress} name={name} />
                ) : null}
              </ReactJsxRuntime.Fragment>
            ) : null}
            {onRemove ? (
              <AttachmentRemoveButton
                type="button"
                onClick={onRemove}
                aria-label={_10({
                  id: "HLazKQ",
                  values: {
                    name: name,
                  },
                })}
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </AttachmentRemoveButton>
            ) : null}
            {showError ? (
              <span
                className="absolute bottom-0 end-0 z-20 rounded-full bg-white p-0.5 text-amber-500 dark:bg-zinc-900"
                data-tooltip-id="global"
                data-tooltip-content={_10({
                  id: "YAbrGo",
                })}
              >
                <WarningTriangleIcon className="h-4 w-4" />
              </span>
            ) : null}
          </div>
        );
      let isMissing =
          !error &&
          (isImageAttachmentResult && previewImage
            ? src
            : metadata.thumbnailBase64),
        isMissing2 =
          allowPreview && !!onViewAttachment && !loading && !loading2 && !flag,
        _10Result =
          attachmentFile.type === ATTACHMENT_REF_TYPE
            ? _10({
                id: "3GIdrp",
              })
            : _10({
                id: "LF5Gc3",
              });
      return (
        <AttachmentItem
          attachmentFile={attachmentFile}
          $={metadata}
          fullWidth={fullWidth}
          C={isMissing2}
          loading={loading}
          F={value2}
          ProgressNameView={ProgressNameView}
          uploadProgress={uploadProgress}
          V={name}
          R={_10}
          onViewAttachment={onViewAttachment}
          error={error}
          j={isMissing}
          P={isImageAttachmentResult}
          D={flag}
          inputRef={inputRef}
          T={text2}
          O={setText2}
          G={callback6}
          Z={helper2}
          onRename={onRename}
          K={helper}
          showDownload={showDownload}
          X={helper3}
          blobURL={blobURL}
          showPasteAsText={showPasteAsText}
          onPasteAsText={onPasteAsText}
          z={_10Result}
          H={fileTypeLabel}
          showEstimatedCost={showEstimatedCost}
          Y={value3}
          showError={showError}
          onRemove={onRemove}
        />
      );
    };
  return attachmentFile.type === "image_url" ? (
    callback7({
      blobURL: attachmentFile.image_url?.url,
    })
  ) : (
    <AttachmentBlobUrlHook
      attachment={attachmentFile}
      passErrorToChildren={true}
      renderWhileLoading={true}
    >
      {callback7}
    </AttachmentBlobUrlHook>
  );
}
export { AttachmentViewerProvider, useAttachmentViewer };
export { CollapseDiagonalIcon };
export { ImageViewerDialog, VIEWER_BUTTON_CLASS, VIEWER_ICON_SIZE_CLASS };
export { useViewableImageProps };
export { AttachmentAndImageViewer };
