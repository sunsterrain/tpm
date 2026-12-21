import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { LinkIcon } from "../icons/LinkIcon.jsx";
import { ExternalLinkIcon } from "../icons/ExternalLinkIcon.jsx";
import { OverlappingSquaresIcon } from "../icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { EyeIcon } from "../icons/EyeIcon.jsx";
import "react/jsx-runtime";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { useLingui } from "@lingui/react";
import { Highlight as DependencyHighlight } from "../Highlight.jsx";
import { useAttachmentViewer } from "./AttachmentAndImageViewer.jsx";
import * as React from "react";
import { getBlobPresignTokens } from "../attachments/SyncBlobPresigning.jsx";
import {
  extractAttachmentRefIds,
  replaceAttachmentReferences,
} from "./AttachmentReferenceResolver.jsx";
import { getBlobAsDataURL } from "../ChatStorage.jsx";
import { toast } from "react-hot-toast";
import {
  BUTTON_BASE_CLASS,
  TAB_BUTTON_ACTIVE_CLASS,
  TAB_BUTTON_HOVER_CLASS,
  MENU_ITEM_CLASS,
} from "../ui/TabButtonStyles.jsx";
import { ChatStorageSection2 as ChatStorageSection2Import } from "../ChatStorage.jsx";
import { IS_TYPINGMIND_MAC_APP, joinClassNames } from "../ChatUtilities.jsx";
let d = async (n) => {
  let l = n.filter(
      (n) => n.sync?.url && !n.sync.url.includes("presign_token="),
    ),
    e = l.length
      ? await getBlobPresignTokens(l.map((n) => n.sync)).catch((n) => {
          console.error("Failed to presign HTML attachment URLs", n);
          return [];
        })
      : [];
  return Object.fromEntries(
    (
      await Promise.all(
        n.map(async (n) => {
          if (n.sync?.url) {
            let l = n.sync.url.includes("presign_token=")
              ? n.sync.url
              : e.find((l) => l.blobID === n.sync.blobID)?.url;
            return [n.id, l];
          }
          if (n.metadata?.localBlobID) {
            let l = await getBlobAsDataURL(n.metadata.localBlobID).catch(
              (n) => {
                console.error("Failed to read local HTML attachment", n);
                return null;
              },
            );
            return [n.id, l];
          }
          return n.metadata?.base64?.startsWith("data:")
            ? [n.id, n.metadata.base64]
            : [n.id, null];
        }),
      )
    ).filter(([, n]) => n),
  );
};
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...o
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...o}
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
    </svg>
  );
}
function WidthHeightView2({
  className = "",
  width = "18px",
  height = "18px",
  ...o
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...o}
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
    </svg>
  );
}
let L = [
  "localhost:8151",
  "localhost:18151",
  "127.0.0.1:8151",
  "127.0.0.1:18151",
];
let j = "typingcloud.local";
var ChatStorageSection2 = ChatStorageSection2Import;
let M = "disabled:opacity-50 disabled:cursor-not-allowed";
function ArtifactPreviewAndToolbar({
  data,
  contentHeight,
  onPinArtifact,
  onUnpinArtifacts,
  navbarItem,
  navbarTrailingActions,
  onShareArtifact,
  fillViewport,
}) {
  let { _: A } = useLingui(),
    E = contentHeight || Math.min(data.inputParams?.canvasHeight || 400, 1e3),
    [B, U] = React.useState(false),
    [H, z] = React.useState(false),
    W = !ChatStorageSection2.f,
    iframeRef = React.useRef(null),
    { html, hasMissingAttachments } = (function (n) {
      let { attachmentRegistry } = useAttachmentViewer(),
        e = React.useMemo(() => extractAttachmentRefIds(n), [n]),
        t = e.filter((n) => attachmentRegistry?.[n]).join(","),
        [o, r] = React.useState(null);
      return (React.useEffect(() => {
        if (!e.length) return;
        let o = false;
        d(e.map((n) => attachmentRegistry?.[n]).filter(Boolean)).then((l) => {
          o ||
            r({
              source: n,
              knownIDsKey: t,
              html: replaceAttachmentReferences({
                html: n,
                urls: l,
              }),
              hasMissingAttachments: e.some((n) => !l[n]),
            });
        });
        return () => {
          o = true;
        };
      }, [n, t]),
      e.length)
        ? o?.source === n && o.knownIDsKey === t
          ? o
          : {
              html: null,
              hasMissingAttachments: false,
            }
        : {
            html: n,
            hasMissingAttachments: false,
          };
    })(data.source);
  React.useEffect(() => {
    iframeRef.current &&
      (H || null === html || (iframeRef.current.srcdoc = html));
  }, [H, html]);
  let K = [
      {
        key: "preview",
        label: A({
          id: "rdUucN",
        }),
        icon: <EyeIcon className="w-4 h-4 shrink-0" />,
        selected: !H,
        onClick: () => z(false),
      },
      {
        key: "code",
        label: A({
          id: "EWPtMO",
        }),
        icon: <CodeFileIcon className="w-4 h-4 shrink-0" />,
        selected: H,
        onClick: () => z(true),
      },
    ],
    X = [
      {
        key: "copy",
        label: B
          ? A({
              id: "PiH3UR",
            })
          : A({
              id: "NmPNJJ",
            }),
        icon: B ? (
          <CheckIcon className="w-4 h-4 shrink-0 text-green-600 dark:text-green-400" />
        ) : (
          <OverlappingSquaresIcon className="w-4 h-4 shrink-0" />
        ),
        onClick: () => {
          if (null !== html) {
            U(true);
            setTimeout(() => U(false), 2e3);
            navigator.clipboard.writeText(html);
            toast.success(
              A({
                id: "PiH3UR",
              }),
            );
          }
        },
        disabled: null === html,
      },
      W
        ? {
            key: "open-in-window",
            label: A({
              id: "N5skTB",
            }),
            icon: <ExternalLinkIcon className="w-4 h-4 shrink-0" />,
            onClick: () => {
              IS_TYPINGMIND_MAC_APP
                ? window.alert(
                    A({
                      id: "ZHXbHM",
                    }),
                  )
                : (({ source }) => {
                    let l = (({ host } = {}) => {
                        let l, e;
                        e = String(
                          (l = String(
                            (host ?? window.location.host) || "",
                          ).toLowerCase()) || "",
                        )
                          .split(":")[0]
                          .toLowerCase();
                        if (L.includes(l) || e === j || e.endsWith("." + j))
                          return "http://localhost:8151/sandbox";
                        let t = crypto
                          .randomUUID()
                          .replace(/-/g, "")
                          .slice(0, 16)
                          .toLowerCase();
                        return `https://${t}.typing.link/sandbox`;
                      })(),
                      e = window.open(
                        l,
                        "_blank",
                        `toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`,
                      );
                    if (!e) return;
                    e.moveTo(0, 0);
                    e.resizeTo(screen.availWidth, screen.availHeight);
                    let origin = new URL(l).origin,
                      o = (l) => {
                        if (!(l.source !== e || l.origin !== origin)) {
                          if (l.data?.type === "tm-artifact-sandbox-ready") {
                            e.postMessage(
                              {
                                type: "tm-artifact-html",
                                source,
                              },
                              origin,
                            );
                            window.removeEventListener("message", o);
                          }
                        }
                      };
                    return window.addEventListener("message", o);
                  })({
                    source: html ?? data.source,
                  });
            },
          }
        : null,
      onShareArtifact
        ? {
            key: "share",
            label: A({
              id: "P11XmC",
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
            label: A({
              id: "xgss0e",
            }),
            icon: <WidthHeightView2 className="w-4 h-4 shrink-0" />,
            onClick: onPinArtifact,
          }
        : null,
      onUnpinArtifacts
        ? {
            key: "unpin",
            label: A({
              id: "enkk1U",
            }),
            icon: (
              <WidthHeightView
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              />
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
          <div
            className={joinClassNames(
              "flex min-w-0 items-center",
              fillViewport ? "flex-1" : "",
            )}
          >
            {navbarItem}
          </div>
        ) : null}
        {hasMissingAttachments ? (
          <WarningTriangleIcon
            role="img"
            tabIndex={0}
            aria-label={A({
              id: "AbTaZu",
            })}
            data-tooltip-id="global"
            data-tooltip-content={A({
              id: "KyRC1f",
            })}
            className="w-4 h-4 shrink-0 self-center cursor-help text-amber-700 dark:text-amber-400"
          />
        ) : null}
        <div className="ms-auto hidden gap-0.5 rounded-[9.5px] bg-slate-100 p-0.5 dark:bg-white/15 sm:inline-flex">
          {K.map((n) => (
            <button
              data-element-id="artifact-toolbar-view-button"
              data-element-key={n.key}
              type="button"
              aria-pressed={n.selected}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                "px-2.5",
                n.selected ? TAB_BUTTON_ACTIVE_CLASS : TAB_BUTTON_HOVER_CLASS,
              )}
              onClick={n.onClick}
              key={n.key}
            >
              {n.icon}
              <span>{n.label}</span>
            </button>
          ))}
          {X.map((n) => (
            <button
              data-element-id="artifact-toolbar-action-button"
              data-element-key={n.key}
              type="button"
              aria-label={n.label}
              disabled={n.disabled}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                "w-9",
                TAB_BUTTON_HOVER_CLASS,
                M,
              )}
              onClick={n.onClick}
              data-tooltip-id="global"
              data-tooltip-content={n.label}
              data-tooltip-place="top"
              key={n.key}
            >
              {n.icon}
            </button>
          ))}
          {navbarTrailingActions}
        </div>
        <Menu as="div" className="ms-auto shrink-0 sm:hidden">
          <MenuButton
            data-element-id="artifact-toolbar-menu-button"
            aria-label={A({
              id: "H6MWgV",
            })}
            className={joinClassNames(
              BUTTON_BASE_CLASS,
              "w-9",
              TAB_BUTTON_HOVER_CLASS,
              "data-[open]:bg-slate-900/20 dark:data-[open]:bg-white/20",
            )}
          >
            <MoreVerticalIcon
              className="w-5 h-5 shrink-0"
              width="20px"
              height="20px"
            />
          </MenuButton>
          <MenuItems
            data-element-id="artifact-toolbar-menu"
            modal={false}
            anchor="bottom end"
            transition={true}
            className="z-[80] w-60 origin-top-right rounded-xl bg-white p-2 shadow-lg ring-1 ring-slate-200 transition focus:outline-none [--anchor-gap:4px] data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:duration-100 data-[enter]:ease-out data-[leave]:duration-75 data-[leave]:ease-in dark:bg-zinc-900 dark:text-gray-100 dark:ring-white/[15%]"
          >
            {K.map((n) => (
              <MenuItem key={n.key}>
                <button
                  data-element-id="artifact-toolbar-view-menu-item"
                  data-element-key={n.key}
                  type="button"
                  aria-current={n.selected ? "true" : void 0}
                  className={MENU_ITEM_CLASS}
                  onClick={n.onClick}
                >
                  {n.icon}
                  <span className="flex-1 text-start">{n.label}</span>
                  {n.selected ? (
                    <CheckIcon className="w-4 h-4 shrink-0" />
                  ) : null}
                </button>
              </MenuItem>
            ))}
            <div className="my-1 border-t border-slate-200 dark:border-white/[15%]" />
            {X.map((n) => (
              <MenuItem disabled={n.disabled} key={n.key}>
                <button
                  data-element-id="artifact-toolbar-action-menu-item"
                  data-element-key={n.key}
                  type="button"
                  disabled={n.disabled}
                  className={joinClassNames(MENU_ITEM_CLASS, M)}
                  onClick={n.onClick}
                >
                  {n.icon}
                  <span className="flex-1 text-start">{n.label}</span>
                </button>
              </MenuItem>
            ))}
          </MenuItems>
        </Menu>
        {navbarTrailingActions ? (
          <div className="flex shrink-0 sm:hidden">{navbarTrailingActions}</div>
        ) : null}
      </div>
      <div
        className={joinClassNames(
          "relative",
          fillViewport ? "min-h-0 flex-1 overflow-hidden" : "my-4",
        )}
      >
        {null === html ? (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500 dark:text-gray-400">
            <LoadingSpinner />
          </div>
        ) : null}
        {H ? (
          <DependencyHighlight
            customStyle={{
              lineHeight: "1.25em",
              fontSize: "0.875em",
              height: fillViewport ? "100%" : E,
              maxHeight: fillViewport ? "100%" : E,
              margin: 0,
              overflow: "auto",
              boxSizing: "border-box",
            }}
            language="html"
          >
            {html || ""}
          </DependencyHighlight>
        ) : (
          <iframe
            style={{
              height: fillViewport ? "100%" : E,
            }}
            className={
              fillViewport
                ? "block h-full w-full border-0"
                : "w-full rounded-md"
            }
            ref={iframeRef}
            title={A({
              id: "KJPQX4",
            })}
            sandbox="allow-scripts allow-modals"
          />
        )}
      </div>
    </div>
  );
}
export { ArtifactPreviewAndToolbar };
