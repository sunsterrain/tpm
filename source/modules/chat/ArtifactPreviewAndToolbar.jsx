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
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
let callback = async (items) => {
  let filtered = items.filter(
      (item) => item.sync?.url && !item.sync.url.includes("presign_token="),
    ),
    items2 = filtered.length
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
            let url = item.sync.url.includes("presign_token=")
              ? item.sync.url
              : items2.find((item2) => item2.blobID === item.sync.blobID)?.url;
            return [item.id, url];
          }
          if (item.metadata?.localBlobID) {
            let value = await getBlobAsDataURL(item.metadata.localBlobID).catch(
              (error) => {
                console.error("Failed to read local HTML attachment", error);
                return null;
              },
            );
            return [item.id, value];
          }
          return item.metadata?.base64?.startsWith("data:")
            ? [item.id, item.metadata.base64]
            : [item.id, null];
        }),
      )
    ).filter(([, value]) => value),
  );
};
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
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
    </svg>
  );
}
function WidthHeightView2({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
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
    </svg>
  );
}
let items3 = [
  "localhost:8151",
  "localhost:18151",
  "127.0.0.1:8151",
  "127.0.0.1:18151",
];
let text = "typingcloud.local";
var ChatStorageSection2 = ChatStorageSection2Import;
let text2 = "disabled:opacity-50 disabled:cursor-not-allowed";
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
  let { _: _ } = useLingui(),
    value =
      contentHeight || Math.min(data.inputParams?.canvasHeight || 400, 1e3),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    isMissing = !ChatStorageSection2.f,
    iframeRef = React.useRef(null),
    { html, hasMissingAttachments } = (function (value2) {
      let { attachmentRegistry } = useAttachmentViewer(),
        items = React.useMemo(() => extractAttachmentRefIds(value2), [value2]),
        joined = items.filter((item) => attachmentRegistry?.[item]).join(","),
        [state, setState] = React.useState(null);
      return (React.useEffect(() => {
        if (!items.length) return;
        let flag3 = false;
        callback(
          items.map((item) => attachmentRegistry?.[item]).filter(Boolean),
        ).then((result) => {
          flag3 ||
            setState({
              source: value2,
              knownIDsKey: joined,
              html: replaceAttachmentReferences({
                html: value2,
                urls: result,
              }),
              hasMissingAttachments: items.some((item) => !result[item]),
            });
        });
        return () => {
          flag3 = true;
        };
      }, [value2, joined]),
      items.length)
        ? state?.source === value2 && state.knownIDsKey === joined
          ? state
          : {
              html: null,
              hasMissingAttachments: false,
            }
        : {
            html: value2,
            hasMissingAttachments: false,
          };
    })(data.source);
  React.useEffect(() => {
    iframeRef.current &&
      (flag2 || null === html || (iframeRef.current.srcdoc = html));
  }, [flag2, html]);
  let items2 = [
      {
        key: "preview",
        label: _({
          id: "rdUucN",
        }),
        icon: <EyeIcon className="w-4 h-4 shrink-0" />,
        selected: !flag2,
        onClick: () => setFlag2(false),
      },
      {
        key: "code",
        label: _({
          id: "EWPtMO",
        }),
        icon: <CodeFileIcon className="w-4 h-4 shrink-0" />,
        selected: flag2,
        onClick: () => setFlag2(true),
      },
    ],
    filtered = [
      {
        key: "copy",
        label: flag
          ? _({
              id: "PiH3UR",
            })
          : _({
              id: "NmPNJJ",
            }),
        icon: flag ? (
          <CheckIcon className="w-4 h-4 shrink-0 text-green-600 dark:text-green-400" />
        ) : (
          <OverlappingSquaresIcon className="w-4 h-4 shrink-0" />
        ),
        onClick: () => {
          if (null !== html) {
            setFlag(true);
            setTimeout(() => setFlag(false), 2e3);
            navigator.clipboard.writeText(html);
            toast.success(
              _({
                id: "PiH3UR",
              }),
            );
          }
        },
        disabled: null === html,
      },
      isMissing
        ? {
            key: "open-in-window",
            label: _({
              id: "N5skTB",
            }),
            icon: <ExternalLinkIcon className="w-4 h-4 shrink-0" />,
            onClick: () => {
              IS_TYPINGMIND_MAC_APP
                ? window.alert(
                    _({
                      id: "ZHXbHM",
                    }),
                  )
                : (({ source }) => {
                    let url = (({ host } = {}) => {
                        let value2, text3;
                        text3 = String(
                          (value2 = String(
                            (host ?? window.location.host) || "",
                          ).toLowerCase()) || "",
                        )
                          .split(":")[0]
                          .toLowerCase();
                        if (
                          items3.includes(value2) ||
                          text3 === text ||
                          text3.endsWith("." + text)
                        )
                          return "http://localhost:8151/sandbox";
                        let lowerCased = crypto
                          .randomUUID()
                          .replace(/-/g, "")
                          .slice(0, 16)
                          .toLowerCase();
                        return `https://${lowerCased}.typing.link/sandbox`;
                      })(),
                      value3 = window.open(
                        url,
                        "_blank",
                        `toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`,
                      );
                    if (!value3) return;
                    value3.moveTo(0, 0);
                    value3.resizeTo(screen.availWidth, screen.availHeight);
                    let origin = new URL(url).origin,
                      handleMessage = (value2) => {
                        if (
                          !(
                            value2.source !== value3 || value2.origin !== origin
                          )
                        ) {
                          if (
                            value2.data?.type === "tm-artifact-sandbox-ready"
                          ) {
                            value3.postMessage(
                              {
                                type: "tm-artifact-html",
                                source,
                              },
                              origin,
                            );
                            window.removeEventListener(
                              "message",
                              handleMessage,
                            );
                          }
                        }
                      };
                    return window.addEventListener("message", handleMessage);
                  })({
                    source: html ?? data.source,
                  });
            },
          }
        : null,
      onShareArtifact
        ? {
            key: "share",
            label: _({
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
            label: _({
              id: "xgss0e",
            }),
            icon: <WidthHeightView2 className="w-4 h-4 shrink-0" />,
            onClick: onPinArtifact,
          }
        : null,
      onUnpinArtifacts
        ? {
            key: "unpin",
            label: _({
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
            aria-label={_({
              id: "AbTaZu",
            })}
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "KyRC1f",
            })}
            className="w-4 h-4 shrink-0 self-center cursor-help text-amber-700 dark:text-amber-400"
          />
        ) : null}
        <div className="ms-auto hidden gap-0.5 rounded-[9.5px] bg-slate-100 p-0.5 dark:bg-white/15 sm:inline-flex">
          {items2.map((item) => (
            <button
              data-element-id="artifact-toolbar-view-button"
              data-element-key={item.key}
              type="button"
              aria-pressed={item.selected}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                "px-2.5",
                item.selected
                  ? TAB_BUTTON_ACTIVE_CLASS
                  : TAB_BUTTON_HOVER_CLASS,
              )}
              onClick={item.onClick}
              key={item.key}
            >
              {item.icon}
              <span>{item.label}</span>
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
                text2,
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
        </div>
        <Menu as="div" className="ms-auto shrink-0 sm:hidden">
          <MenuButton
            data-element-id="artifact-toolbar-menu-button"
            aria-label={_({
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
            {items2.map((item) => (
              <MenuItem key={item.key}>
                <button
                  data-element-id="artifact-toolbar-view-menu-item"
                  data-element-key={item.key}
                  type="button"
                  aria-current={item.selected ? "true" : void 0}
                  className={MENU_ITEM_CLASS}
                  onClick={item.onClick}
                >
                  {item.icon}
                  <Text as="span" layout="start" className="flex-1">
                    {item.label}
                  </Text>
                  {item.selected ? (
                    <CheckIcon className="w-4 h-4 shrink-0" />
                  ) : null}
                </button>
              </MenuItem>
            ))}
            <div className="my-1 border-t border-slate-200 dark:border-white/[15%]" />
            {filtered.map((item) => (
              <MenuItem disabled={item.disabled} key={item.key}>
                <button
                  data-element-id="artifact-toolbar-action-menu-item"
                  data-element-key={item.key}
                  type="button"
                  disabled={item.disabled}
                  className={joinClassNames(MENU_ITEM_CLASS, text2)}
                  onClick={item.onClick}
                >
                  {item.icon}
                  <Text as="span" layout="start" className="flex-1">
                    {item.label}
                  </Text>
                </button>
              </MenuItem>
            ))}
          </MenuItems>
        </Menu>
        {navbarTrailingActions ? (
          <Stack layout="row" noShrink className="sm:hidden">
            {navbarTrailingActions}
          </Stack>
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
        {flag2 ? (
          <DependencyHighlight
            customStyle={{
              lineHeight: "1.25em",
              fontSize: "0.875em",
              height: fillViewport ? "100%" : value,
              maxHeight: fillViewport ? "100%" : value,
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
              height: fillViewport ? "100%" : value,
            }}
            className={
              fillViewport
                ? "block h-full w-full border-0"
                : "w-full rounded-md"
            }
            ref={iframeRef}
            title={_({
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
