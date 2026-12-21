import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { AttachmentBlobUrlHookApi as AttachmentBlobUrlHookApiImport } from "../attachments/AttachmentBlobUrlHook.jsx";
import { AttachmentAndImageViewerApi as AttachmentAndImageViewerApiImport } from "./AttachmentAndImageViewer.jsx";
import { AttachmentAndImageViewerSection1 as AttachmentAndImageViewerSection1Import } from "./AttachmentAndImageViewer.jsx";
import { AttachmentTypeIconApi as AttachmentTypeIconApiImport } from "../attachments/AttachmentTypeIcon.jsx";
import { AttachmentAndImageViewerSection4 as AttachmentAndImageViewerSection4Import } from "./AttachmentAndImageViewer.jsx";
import { ChatStorageSection15 as ChatStorageSection15Import } from "../ChatStorage.jsx";
import { FileFormatAndMimeUtilitiesApi as FileFormatAndMimeUtilitiesApiImport } from "../attachments/FileFormatAndMimeUtilities.jsx";
let ImageContentBlockSection1;
let ImageContentBlockApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  AttachmentBlobUrlHookApi = AttachmentBlobUrlHookApiImport,
  AttachmentAndImageViewerApi = AttachmentAndImageViewerApiImport,
  AttachmentAndImageViewerSection1 = AttachmentAndImageViewerSection1Import;
let handleWidthHeight = ({
  width,
  height
}) => ({
  ...(width ? {
    width: `min(${Math.min(width / 2, 500)}px,100%)`
  } : {}),
  maxWidth: "500px",
  ...(height && width ? {
    aspectRatio: `${width} / ${height}`
  } : {})
});
function BlockAllowPreviewView({
  block,
  allowPreview = true
}) {
  let {
      _: s
    } = (0, LinguiReact.z)(),
    {
      getImageProps
    } = (0, AttachmentAndImageViewerSection1.f)();
  if (!block) return null;
  let d = ({
    alt,
    src,
    width,
    height
  }) => <img alt={alt} src={src} {...getImageProps({
    src,
    alt,
    name: block.metadata?.name,
    className: "max-w-full rounded-lg block bg-black/20 w-full border-gray-200 dark:border-gray-600 border",
    enabled: allowPreview
  })} data-width={width || void 0} data-height={height || void 0} style={handleWidthHeight({
    width,
    height
  })} />;
  return <div className={"w-full"}>
      {"image_url" === block.type ? <div className={"w-full"}>
          {d({
        src: block.image_url?.url,
        alt: block.metadata?.alt || block.metadata?.name || s({
          id: "msjSlw"
        }),
        width: block.metadata?.width,
        height: block.metadata?.height
      })}
        </div> : "tm_image_file" === block.type ? <div className={"w-full"} style={block.metadata?.width && block.metadata?.height ? handleWidthHeight({
      width: block.metadata.width,
      height: block.metadata.height
    }) : void 0}>
          {<AttachmentBlobUrlHookApi.f attachment={block}>
              {({
          blobURL
        }) => d({
          alt: block.metadata?.alt || block.metadata?.name || s({
            id: "msjSlw"
          }),
          src: blobURL || block.metadata?.base64,
          width: block.metadata?.width,
          height: block.metadata?.height
        })}
            </AttachmentBlobUrlHookApi.f>}
        </div> : <AttachmentAndImageViewerApi.f showPasteAsText={false} attachmentFile={block} allowPreview={allowPreview} />}
    </div>;
}
ImageContentBlockSection1 = {
  f: BlockAllowPreviewView
};
var AttachmentTypeIconApi = AttachmentTypeIconApiImport,
  AttachmentAndImageViewerSection4 = AttachmentAndImageViewerSection4Import,
  ChatStorageSection15 = ChatStorageSection15Import,
  FileFormatAndMimeUtilitiesApi = FileFormatAndMimeUtilitiesApiImport;
ImageContentBlockApi = {
  f: function ({
    attachmentID,
    alt,
    children,
    inline = false,
    renderVideo = false
  }) {
    let {
        attachmentRegistry,
        onViewAttachment
      } = (0, AttachmentAndImageViewerSection4.B)(),
      f = attachmentRegistry?.[attachmentID];
    if (inline) {
      let r = f?.metadata?.name || children || alt || attachmentID,
        o = !!(f && onViewAttachment);
      return (0, ReactJsxRuntime.jsxs)(o ? "button" : "span", {
        type: o ? "button" : void 0,
        title: "string" == typeof r ? r : void 0,
        className: `inline-flex max-w-full items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 align-middle text-start text-xs font-medium leading-4 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 ${o ? "cursor-pointer transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:hover:border-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-300" : ""}`,
        onClick: o ? () => onViewAttachment({
          attachment: f
        }) : void 0,
        children: [<span aria-hidden={"true"} className={"flex shrink-0 items-center"}>
            {f ? <AttachmentTypeIconApi.f attachment={f} className={"h-3.5 w-3.5"} /> : <ChatStorageSection15.f className={"h-3.5 w-3.5"} />}
          </span>, <span className={"min-w-0 truncate"}>{r}</span>]
      });
    }
    return f ? renderVideo && (0, FileFormatAndMimeUtilitiesApi.o)(f) === FileFormatAndMimeUtilitiesApi.k.VIDEO ? <AttachmentBlobUrlHookApi.f attachment={f}>
          {({
        blobURL
      }) => <video controls={true} playsInline={true} preload={"metadata"} src={blobURL || f.metadata?.base64} aria-label={alt || f.metadata?.alt || f.metadata?.name} className={"block max-h-[70vh] w-full max-w-[500px] rounded-lg border border-gray-200 bg-black dark:border-gray-600"} />}
        </AttachmentBlobUrlHookApi.f> : <BlockAllowPreviewView block={alt ? {
      ...f,
      metadata: {
        ...f.metadata,
        alt
      }
    } : f} /> : <span className={"inline-flex items-center gap-1 text-gray-500 dark:text-gray-400"}>
        {[<ChatStorageSection15.f className={"w-3 h-3 flex-shrink-0"} />, <span>{children || alt || attachmentID}</span>]}
      </span>;
  }
};
export { ImageContentBlockApi, ImageContentBlockSection1 };
