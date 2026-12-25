import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { LinkIcon } from "../../shared/icons/LinkIcon.jsx";
import { ExternalLinkIcon } from "../../shared/icons/ExternalLinkIcon.jsx";
import { OverlappingSquaresIcon } from "../../shared/icons/OverlappingSquaresIcon.jsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.jsx";
import { MenuItem } from "@headlessui/react";
import { useLingui } from "@lingui/react";
import { Highlight } from "../../shared/ui/Highlight.jsx";
import { useAttachmentViewer } from "../attachments/AttachmentAndImageViewer.jsx";
import { useEffect, useMemo, useRef, useState } from "react";
import { getBlobPresignTokens } from "../attachments/getBlobPresignTokens.js";
import {
  extractAttachmentRefIds,
  replaceAttachmentReferences,
} from "../attachments/AttachmentReferenceResolver.js";
import {
  getBlobAsDataURL,
  IS_SELF_HOSTED_BUILD,
} from "../../services/storage/ChatStorage.jsx";
import { toast } from "react-hot-toast";
import {
  BUTTON_BASE_CLASS,
  TAB_BUTTON_ACTIVE_CLASS,
  TAB_BUTTON_HOVER_CLASS,
  MENU_ITEM_CLASS,
} from "../../shared/ui/TabButtonStyles.js";
import { IS_TYPINGMIND_MAC_APP } from "../../shared/utils/browser.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.jsx";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.jsx";
import { SmallCheckIcon } from "../../shared/ui/icons/SmallCheckIcon.jsx";
import { SmallEyeIcon } from "../../shared/ui/icons/SmallEyeIcon.jsx";
import {
  ArtifactCopiedIcon,
  ArtifactLoading,
  ArtifactMenuDivider,
  ArtifactToolbar,
  ArtifactViewSwitch,
  ArtifactWarningIcon,
} from "./ArtifactPreviewAndToolbarElements.jsx";

const presignSyncedAttachments = async (items) => {
  const filtered = items.filter(
    (item) => item.sync?.url && !item.sync.url.includes("presign_token="),
  );
  const blobPresignTokens = filtered.length
    ? await getBlobPresignTokens(filtered.map((item) => item.sync)).catch(
        (error) => {
          console.error("Failed to presign HTML attachment URLs", error);
          return [];
        },
      )
    : [];
  return Object.fromEntries(
    (
      await Promise.all(
        items.map(async (item) => {
          if (item.sync?.url) {
            const url = item.sync.url.includes("presign_token=")
              ? item.sync.url
              : blobPresignTokens.find(
                  (blobPresignToken) =>
                    blobPresignToken.blobID === item.sync.blobID,
                )?.url;
            return [item.id, url];
          }
          if (item.metadata?.localBlobID) {
            const blobAsDataURL = await getBlobAsDataURL(
              item.metadata.localBlobID,
            ).catch((error) => {
              console.error("Failed to read local HTML attachment", error);
              return null;
            });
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

function InlineViewIcon({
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
      <g fill="currentColor">
        <rect
          height="12.5"
          width="14.5"
          fill="none"
          rx="2"
          ry="2"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(18 18) rotate(180)"
          x="1.75"
          y="2.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="4.75"
          x2="13.25"
          y1="12.25"
          y2="12.25"
        />
      </g>
    </SvgIcon>
  );
}

function SidePanelIcon({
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
      <g fill="currentColor">
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="11.75"
          x2="11.75"
          y1="2.75"
          y2="15.25"
        />
        <rect
          height="12.5"
          width="14.5"
          fill="none"
          rx="2"
          ry="2"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="1.75"
          y="2.75"
        />
      </g>
    </SvgIcon>
  );
}

const LOCAL_SANDBOX_HOSTS = [
  "localhost:8151",
  "localhost:18151",
  "127.0.0.1:8151",
  "127.0.0.1:18151",
];

const LOCAL_SANDBOX_DOMAIN = "typingcloud.local";
const DISABLED_CLASSES = "disabled:opacity-50 disabled:cursor-not-allowed";
function openArtifactInNewWindow({ source }) {
  const url = (({ host } = {}) => {
    const hostWithPort = String(
      (host ?? window.location.host) || "",
    ).toLowerCase();
    const hostname = String(hostWithPort || "")
      .split(":")[0]
      .toLowerCase();
    if (
      LOCAL_SANDBOX_HOSTS.includes(hostWithPort) ||
      hostname === LOCAL_SANDBOX_DOMAIN ||
      hostname.endsWith("." + LOCAL_SANDBOX_DOMAIN)
    )
      return "http://localhost:8151/sandbox";
    const lowerCased = crypto
      .randomUUID()
      .replace(/-/g, "")
      .slice(0, 16)
      .toLowerCase();
    return `https://${lowerCased}.typing.link/sandbox`;
  })();
  const port = window.open(
    url,
    "_blank",
    `toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`,
  );
  if (!port) return;
  port.moveTo(0, 0);
  port.resizeTo(screen.availWidth, screen.availHeight);
  const origin = new URL(url).origin;
  const handleMessage = (messageEvent) => {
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

function useHTMLWithAttachments(html) {
  const { attachmentRegistry } = useAttachmentViewer();
  const attachmentRefIds = useMemo(() => extractAttachmentRefIds(html), [html]);
  const joined = attachmentRefIds
    .filter((item) => attachmentRegistry?.[item])
    .join(",");
  const [previewReport, setPreviewReport] = useState(null);
  useEffect(() => {
    if (!attachmentRefIds.length) return;
    let isCancelled = false;
    presignSyncedAttachments(
      attachmentRefIds
        .map((item) => attachmentRegistry?.[item])
        .filter(Boolean),
    ).then((urls) => {
      if (!isCancelled) {
        setPreviewReport({
          source: html,
          knownIDsKey: joined,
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
  }, [html, joined]);
  if (!attachmentRefIds.length) {
    return {
      html,
      hasMissingAttachments: false,
    };
  }
  if (previewReport?.source === html && previewReport.knownIDsKey === joined) {
    return previewReport;
  }
  return {
    html: null,
    hasMissingAttachments: false,
  };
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
}) {
  const { _ } = useLingui();
  const contentHeight2 =
    contentHeight || Math.min(data.inputParams?.canvasHeight || 400, 1e3);
  const [isCopied, setIsCopied] = useState(false);
  const [selected, setSelected] = useState(false);
  const isMissing = !IS_SELF_HOSTED_BUILD;
  const iframeRef = useRef(null);
  const { html, hasMissingAttachments } = useHTMLWithAttachments(data.source);
  useEffect(() => {
    if (iframeRef.current && !(selected || html === null)) {
      iframeRef.current.srcdoc = html;
    }
  }, [selected, html]);
  const viewOptions = [
    {
      key: "preview",
      label: _({
        id: "rdUucN" /* Preview */,
      }),
      icon: <SmallEyeIcon />,
      selected: !selected,
      onClick: () => setSelected(false),
    },
    {
      key: "code",
      label: _({
        id: "EWPtMO" /* Code */,
      }),
      icon: <CodeFileIcon className="w-4 h-4 shrink-0" />,
      selected,
      onClick: () => setSelected(true),
    },
  ];
  const filtered = [
    {
      key: "copy",
      label: isCopied
        ? _({
            id: "PiH3UR" /* Copied! */,
          })
        : _({
            id: "NmPNJJ" /* Copy code */,
          }),
      icon: isCopied ? (
        <ArtifactCopiedIcon />
      ) : (
        <OverlappingSquaresIcon className="w-4 h-4 shrink-0" />
      ),
      onClick: () => {
        if (html !== null) {
          setIsCopied(true);
          setTimeout(() => setIsCopied(false), 2e3);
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
    isMissing
      ? {
          key: "open-in-window",
          label: _({
            id: "N5skTB" /* Open in separate window */,
          }),
          icon: <ExternalLinkIcon className="w-4 h-4 shrink-0" />,
          onClick: () => {
            if (IS_TYPINGMIND_MAC_APP) {
              window.alert(
                _({
                  id: "ZHXbHM" /* Sorry, this feature is not available in the Mac app. */,
                }),
              );
            } else {
              openArtifactInNewWindow({
                source: html ?? data.source,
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
          icon: <LinkIcon className="w-4 h-4 shrink-0" />,
          onClick: () =>
            onShareArtifact({
              source: data.source,
              inputParams: data.inputParams,
            }),
        }
      : null,
    onPinArtifact
      ? {
          key: "pin",
          label: _({
            id: "xgss0e" /* Show in artifacts panel */,
          }),
          icon: <SidePanelIcon className="w-4 h-4 shrink-0" />,
          onClick: onPinArtifact,
        }
      : null,
    onUnpinArtifacts
      ? {
          key: "unpin",
          label: _({
            id: "enkk1U" /* View inline in chat */,
          }),
          icon: (
            <InlineViewIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          ),
          onClick: onUnpinArtifacts,
        }
      : null,
  ].filter(Boolean);
  return (
    <div
      className={
        fillViewport ? "flex h-full min-h-0 flex-col overflow-hidden" : ""
      }
    >
      <div
        className={
          fillViewport
            ? "flex shrink-0 items-center gap-2 border-b border-slate-900/10 px-3 py-1.5 dark:border-white/10"
            : "text-center flex items-center justify-end gap-2 mb-2 sm:mt-2"
        }
      >
        {navbarItem ? (
          <Row minZero grow={fillViewport}>
            {navbarItem}
          </Row>
        ) : null}
        {hasMissingAttachments ? (
          <ArtifactWarningIcon
            role="img"
            tabIndex={0}
            aria-label={_({
              id: "AbTaZu" /* Missing attachments */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "KyRC1f" /* Some attachments are not available. This artifact may be incomplete. */,
            })}
          />
        ) : null}
        <ArtifactViewSwitch>
          {viewOptions.map((viewOption) => (
            <button
              data-element-id="artifact-toolbar-view-button"
              data-element-key={viewOption.key}
              type="button"
              aria-pressed={viewOption.selected}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                "px-2.5",
                viewOption.selected
                  ? TAB_BUTTON_ACTIVE_CLASS
                  : TAB_BUTTON_HOVER_CLASS,
              )}
              onClick={viewOption.onClick}
              key={viewOption.key}
            >
              {viewOption.icon}
              <span>{viewOption.label}</span>
            </button>
          ))}
          {filtered.map((item) => (
            <button
              data-element-id="artifact-toolbar-action-button"
              data-element-key={item.key}
              type="button"
              aria-label={item.label}
              disabled={item.disabled}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                "w-9",
                TAB_BUTTON_HOVER_CLASS,
                DISABLED_CLASSES,
              )}
              onClick={item.onClick}
              data-tooltip-id="global"
              data-tooltip-content={item.label}
              data-tooltip-place="top"
              key={item.key}
            >
              {item.icon}
            </button>
          ))}
          {navbarTrailingActions}
        </ArtifactViewSwitch>
        <Dropdown pushEnd noShrink className="sm:hidden">
          <MenuTrigger
            data-element-id="artifact-toolbar-menu-button"
            aria-label={_({
              id: "H6MWgV" /* Artifact actions */,
            })}
            w="9"
            className={joinClassNames(
              "data-[open]:bg-slate-900/20 dark:data-[open]:bg-white/20",
              BUTTON_BASE_CLASS,
              TAB_BUTTON_HOVER_CLASS,
            )}
          >
            <MenuDotsIcon width="20px" height="20px" />
          </MenuTrigger>
          <ArtifactToolbar
            data-element-id="artifact-toolbar-menu"
            modal={false}
            anchor="bottom end"
            width="60"
          >
            {viewOptions.map((viewOption) => (
              <MenuItem key={viewOption.key}>
                <button
                  data-element-id="artifact-toolbar-view-menu-item"
                  data-element-key={viewOption.key}
                  type="button"
                  aria-current={viewOption.selected ? "true" : undefined}
                  className={MENU_ITEM_CLASS}
                  onClick={viewOption.onClick}
                >
                  {viewOption.icon}
                  <Text grow layout="start">
                    {viewOption.label}
                  </Text>
                  {viewOption.selected ? <SmallCheckIcon /> : null}
                </button>
              </MenuItem>
            ))}
            <ArtifactMenuDivider />
            {filtered.map((item) => (
              <MenuItem disabled={item.disabled} key={item.key}>
                <button
                  data-element-id="artifact-toolbar-action-menu-item"
                  data-element-key={item.key}
                  type="button"
                  disabled={item.disabled}
                  className={joinClassNames(MENU_ITEM_CLASS, DISABLED_CLASSES)}
                  onClick={item.onClick}
                >
                  {item.icon}
                  <Text grow layout="start">
                    {item.label}
                  </Text>
                </button>
              </MenuItem>
            ))}
          </ArtifactToolbar>
        </Dropdown>
        {navbarTrailingActions ? (
          <Row noShrink from="onlyPhone" align="none">
            {navbarTrailingActions}
          </Row>
        ) : null}
      </div>
      <Stack
        position="relative"
        className={joinClassNames(
          fillViewport ? "min-h-0 flex-1 overflow-hidden" : "my-4",
        )}
      >
        {html === null ? (
          <ArtifactLoading>
            <LoadingSpinner />
          </ArtifactLoading>
        ) : null}
        {selected ? (
          <Highlight
            customStyle={{
              lineHeight: "1.25em",
              fontSize: "0.875em",
              height: fillViewport ? "100%" : contentHeight2,
              maxHeight: fillViewport ? "100%" : contentHeight2,
              margin: 0,
              overflow: "auto",
              boxSizing: "border-box",
            }}
            language="html"
          >
            {html || ""}
          </Highlight>
        ) : (
          <iframe
            style={{
              height: fillViewport ? "100%" : contentHeight2,
            }}
            className={
              fillViewport
                ? "block h-full w-full border-0"
                : "w-full rounded-md"
            }
            ref={iframeRef}
            title={_({
              id: "KJPQX4" /* Artifact preview */,
            })}
            sandbox="allow-scripts allow-modals"
          />
        )}
      </Stack>
    </div>
  );
}
