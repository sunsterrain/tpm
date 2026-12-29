import type { ContentPart } from "../../shared/types";
import { ArtifactPreviewFrame } from "./ArtifactPreviewFrame.tsx";

import { SidePanelIcon } from "../../shared/icons/SidePanelIcon.tsx";
import { InlineViewIcon } from "../../shared/icons/InlineViewIcon.tsx";

import { LinkIcon } from "../../shared/icons/LinkIcon.tsx";
import { ExternalLinkIcon } from "../../shared/icons/ExternalLinkIcon.tsx";
import { OverlappingSquaresIcon } from "../../shared/icons/OverlappingSquaresIcon.tsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.tsx";

import { useLingui } from "@lingui/react";

import { useAttachmentViewer } from "../attachments/AttachmentAndImageViewer.tsx";
import { useEffect, useMemo, useRef, useState } from "react";
import { getBlobPresignTokens } from "../attachments/getBlobPresignTokens.ts";
import {
  extractAttachmentRefIds,
  replaceAttachmentReferences,
} from "../attachments/AttachmentReferenceResolver.ts";
import { getBlobAsDataURL, IS_SELF_HOSTED_BUILD } from "../../services/storage/ChatStorage.ts";
import { toast } from "react-hot-toast";

import { IS_TYPINGMIND_MAC_APP } from "../../shared/utils/browser.ts";

import { SmallEyeIcon } from "../../shared/ui/icons/SmallEyeIcon.tsx";
import { ArtifactCopiedIcon } from "./ArtifactPreviewAndToolbarElements.tsx";
import type { MouseEvent, ReactNode } from "react";

const presignSyncedAttachments = async (items: ContentPart[]) => {
  const unsignedItems = items.filter(
    (item) => item.sync?.url && !item.sync.url.includes("presign_token="),
  );
  const blobPresignTokens = unsignedItems.length
    ? await getBlobPresignTokens(unsignedItems.map((item) => item.sync!)).catch((error) => {
        console.error("Failed to presign HTML attachment URLs", error);
        return [];
      })
    : [];
  return Object.fromEntries(
    (
      await Promise.all(
        items.map(async (item) => {
          if (item.sync?.url) {
            const url = item.sync.url.includes("presign_token=")
              ? item.sync.url
              : blobPresignTokens.find(
                  (blobPresignToken) => blobPresignToken!.blobID === item.sync!.blobID,
                )?.url;
            return [item.id, url];
          }
          if (item.metadata?.localBlobID) {
            const blobAsDataURL = await getBlobAsDataURL(item.metadata.localBlobID).catch(
              (error) => {
                console.error("Failed to read local HTML attachment", error);
                return null;
              },
            );
            return [item.id, blobAsDataURL];
          }
          return item.metadata?.base64?.startsWith("data:")
            ? [item.id, item.metadata.base64]
            : [item.id, null];
        }),
      )
    ).filter(([, entryValue]) => entryValue),
  );
};

const LOCAL_SANDBOX_HOSTS = [
  "localhost:8151",
  "localhost:18151",
  "127.0.0.1:8151",
  "127.0.0.1:18151",
];

const LOCAL_SANDBOX_DOMAIN = "typingcloud.local";

function createSandboxURL() {
  const hostWithPort = String(window.location.host || "").toLowerCase();
  const hostname = String(hostWithPort || "")
    .split(":")[0]
    .toLowerCase();
  if (
    LOCAL_SANDBOX_HOSTS.includes(hostWithPort) ||
    hostname === LOCAL_SANDBOX_DOMAIN ||
    hostname.endsWith("." + LOCAL_SANDBOX_DOMAIN)
  )
    return "http://localhost:8151/sandbox";
  const sandboxID = crypto.randomUUID().replace(/-/g, "").slice(0, 16).toLowerCase();
  return `https://${sandboxID}.typing.link/sandbox`;
}

function openArtifactInNewWindow({ source }: { source: any }) {
  const url = createSandboxURL();
  const port = window.open(
    url,
    "_blank",
    `toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`,
  );
  if (!port) return;
  port.moveTo(0, 0);
  port.resizeTo(screen.availWidth, screen.availHeight);
  const origin = new URL(url).origin;
  const handleMessage = (messageEvent: MessageEvent<any>) => {
    if (
      !(messageEvent.source !== port || messageEvent.origin !== origin) &&
      messageEvent.data?.type === "tm-artifact-sandbox-ready"
    ) {
      port.postMessage(
        {
          type: "tm-artifact-html",
          source,
        },
        origin,
      );
      window.removeEventListener("message", handleMessage);
    }
  };
  return window.addEventListener("message", handleMessage);
}

function useHTMLWithAttachments(html: string) {
  const { attachmentRegistry }: any = useAttachmentViewer();
  const attachmentRefIds = useMemo(() => extractAttachmentRefIds(html), [html]);
  const attachmentRefIdText = attachmentRefIds
    .filter((item) => attachmentRegistry?.[item])
    .join(",");
  const [previewReport, setPreviewReport] = useState<{
    source: string;
    knownIDsKey: string;
    html: string;
    hasMissingAttachments: boolean;
  } | null>(null);
  useEffect(() => {
    if (!attachmentRefIds.length) return;
    let isCancelled = false;
    presignSyncedAttachments(
      attachmentRefIds.map((item) => attachmentRegistry?.[item]).filter(Boolean),
    ).then((urls) => {
      if (!isCancelled) {
        setPreviewReport({
          source: html,
          knownIDsKey: attachmentRefIdText,
          html: replaceAttachmentReferences({
            html,
            urls,
          }),
          hasMissingAttachments: attachmentRefIds.some((item) => !urls[item]),
        });
      }
    });
    return () => {
      isCancelled = true;
    };
  }, [html, attachmentRefIdText]);
  if (!attachmentRefIds.length) {
    return {
      html,
      hasMissingAttachments: false,
    };
  }
  if (previewReport?.source === html && previewReport.knownIDsKey === attachmentRefIdText) {
    return previewReport;
  }
  return {
    html: null,
    hasMissingAttachments: false,
  };
}

interface ArtifactPreviewAndToolbarProps {
  data: any;
  contentHeight?: string;
  onPinArtifact?: () => void;
  onUnpinArtifacts?: (event: MouseEvent<HTMLButtonElement>) => void;
  navbarItem?: ReactNode;
  navbarTrailingActions?: ReactNode;
  onShareArtifact: (value: { source: any; inputParams: any }) => void;
  fillViewport?: boolean;
  pluginName?: string | undefined;
}

export function ArtifactPreviewAndToolbar({
  data,
  contentHeight,
  onPinArtifact,
  onUnpinArtifacts,
  navbarItem,
  navbarTrailingActions,
  onShareArtifact,
  fillViewport,
}: ArtifactPreviewAndToolbarProps) {
  const { _ } = useLingui();
  const frameHeight = contentHeight || Math.min(data!.inputParams?.canvasHeight || 400, 1000);
  const [isCopied, setIsCopied] = useState(false);
  const [isShowingCode, setIsShowingCode] = useState(false);
  const isHostedBuild = !IS_SELF_HOSTED_BUILD;
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const { html, hasMissingAttachments } = useHTMLWithAttachments(data!.source);
  useEffect(() => {
    if (iframeRef.current && !(isShowingCode || html === null)) {
      iframeRef.current.srcdoc = html;
    }
  }, [isShowingCode, html]);
  const viewOptions = [
    {
      key: "preview",
      label: _({
        id: "rdUucN" /* Preview */,
      }),
      icon: <SmallEyeIcon />,
      selected: !isShowingCode,
      onClick: () => setIsShowingCode(false),
    },
    {
      key: "code",
      label: _({
        id: "EWPtMO" /* Code */,
      }),
      icon: <CodeFileIcon size="4" noShrink />,
      selected: isShowingCode,
      onClick: () => setIsShowingCode(true),
    },
  ];
  const toolbarActions = [
    {
      key: "copy",
      label: isCopied
        ? _({
            id: "PiH3UR" /* Copied! */,
          })
        : _({
            id: "NmPNJJ" /* Copy code */,
          }),
      icon: isCopied ? <ArtifactCopiedIcon /> : <OverlappingSquaresIcon size="4" noShrink />,
      onClick: () => {
        if (html !== null) {
          setIsCopied(true);
          setTimeout(() => setIsCopied(false), 2000);
          navigator.clipboard.writeText(html);
          toast.success(
            _({
              id: "PiH3UR" /* Copied! */,
            }),
          );
        }
      },
      disabled: html === null,
    },
    isHostedBuild
      ? {
          key: "open-in-window",
          label: _({
            id: "N5skTB" /* Open in separate window */,
          }),
          icon: <ExternalLinkIcon size="4" noShrink />,
          onClick: () => {
            if (IS_TYPINGMIND_MAC_APP) {
              window.alert(
                _({
                  id: "ZHXbHM" /* Sorry, this feature is not available in the Mac app. */,
                }),
              );
            } else {
              openArtifactInNewWindow({
                source: html ?? data!.source,
              });
            }
          },
        }
      : null,
    onShareArtifact
      ? {
          key: "share",
          label: _({
            id: "P11XmC" /* Share artifact */,
          }),
          icon: <LinkIcon size="4" noShrink />,
          onClick: () =>
            onShareArtifact({
              source: data!.source,
              inputParams: data!.inputParams,
            }),
        }
      : null,
    onPinArtifact
      ? {
          key: "pin",
          label: _({
            id: "xgss0e" /* Show in artifacts panel */,
          }),
          icon: <SidePanelIcon size="4" noShrink />,
          onClick: onPinArtifact,
        }
      : null,
    onUnpinArtifacts
      ? {
          key: "unpin",
          label: _({
            id: "enkk1U" /* View inline in chat */,
          }),
          icon: <InlineViewIcon size="4" noShrink aria-hidden="true" />,
          onClick: onUnpinArtifacts,
        }
      : null,
  ].filter(Boolean);
  return (
    <ArtifactPreviewFrame
      fillViewport={fillViewport}
      navbarItem={navbarItem}
      hasMissingAttachments={hasMissingAttachments}
      viewOptions={viewOptions}
      toolbarActions={toolbarActions}
      navbarTrailingActions={navbarTrailingActions}
      html={html}
      isShowingCode={isShowingCode}
      frameHeight={frameHeight}
      iframeRef={iframeRef}
    />
  );
}
