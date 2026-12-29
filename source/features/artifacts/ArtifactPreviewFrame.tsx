import type { ComponentProps, ReactNode, RefObject } from "react";

import { type MenuPanelProps, MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";

import { Button } from "../../shared/ui/Button.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS } from "../../shared/ui/TabButtonStyles.ts";
import { DISABLED_CLASSES } from "./disabledClasses.ts";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.tsx";
import { Menu, MenuItem } from "@headlessui/react";

import { SmallCheckIcon } from "./ui/SmallCheckIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Highlight } from "../chat/conversation/Highlight.tsx";
import { useLingui } from "@lingui/react";

interface ArtifactPreviewFrameProps {
  fillViewport: boolean | undefined;
  navbarItem: ReactNode;
  hasMissingAttachments: boolean;
  viewOptions: any;
  toolbarActions: any[];
  navbarTrailingActions: ReactNode;
  html: string | null;
  isShowingCode: boolean;
  frameHeight: string | number;
  iframeRef: RefObject<HTMLIFrameElement | null>;
}

export function ArtifactPreviewFrame({
  fillViewport,
  navbarItem,
  hasMissingAttachments,
  viewOptions,
  toolbarActions,
  navbarTrailingActions,
  html,
  isShowingCode,
  frameHeight,
  iframeRef,
}: ArtifactPreviewFrameProps) {
  const { _: translate } = useLingui();
  return (
    <ArtifactPreviewLayout fillViewport={fillViewport!}>
      <ArtifactPreviewToolbar fillViewport={fillViewport!}>
        {navbarItem ? (
          <div className={`flex items-center min-w-0 ${fillViewport ? "flex-1" : ""}`}>
            {navbarItem}
          </div>
        ) : null}
        {hasMissingAttachments ? (
          <WarningTriangleIcon
            className="w-4 h-4 shrink-0 self-center cursor-help text-amber-700 dark:text-amber-400"
            role="img"
            tabIndex={0}
            aria-label={translate("Missing attachments")}
            {...tooltip(
              translate("Some attachments are not available. This artifact may be incomplete."),
            )}
          />
        ) : null}
        <div className="gap-0.5 p-0.5 hidden bg-slate-100 ms-auto rounded-[9.5px] dark:bg-white/15 sm:inline-flex">
          {viewOptions!.map((viewOption: any) => (
            <Button
              data-element-id="artifact-toolbar-view-button"
              data-element-key={viewOption.key}
              type="button"
              aria-pressed={viewOption.selected}
              variant="tabBase"
              className={`px-2.5 text-slate-900 dark:text-white ${viewOption.selected ? "bg-slate-900/20 dark:bg-white/20" : ""} ${viewOption.selected ? "" : "hover:bg-slate-900/10 dark:hover:bg-white/10"}`}
              onClick={viewOption.onClick}
              key={viewOption.key}
            >
              {viewOption.icon}
              <span>{viewOption.label}</span>
            </Button>
          ))}
          {toolbarActions.map((item) => (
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
              {...tooltip(item.label, { place: "top" })}
              key={item.key}
            >
              {item.icon}
            </button>
          ))}
          {navbarTrailingActions}
        </div>
        <Menu as="div" className="ms-auto shrink-0 sm:hidden">
          <MenuTrigger
            data-element-id="artifact-toolbar-menu-button"
            aria-label={translate("Artifact actions")}
            className="w-9 data-[open]:bg-slate-900/20 dark:data-[open]:bg-white/20"
            variant="tabBase"
            tabState="idle"
          >
            <MenuDotsIcon width="20px" height="20px" />
          </MenuTrigger>
          <ArtifactToolbar
            data-element-id="artifact-toolbar-menu"
            modal={false}
            anchor="bottom end"
            className="w-60"
          >
            {viewOptions!.map((viewOption: any) => (
              <MenuItem key={viewOption.key}>
                <Button
                  data-element-id="artifact-toolbar-view-menu-item"
                  data-element-key={viewOption.key}
                  type="button"
                  aria-current={viewOption.selected ? "true" : undefined}
                  variant="menuRow"
                  onClick={viewOption.onClick}
                >
                  {viewOption.icon}
                  <span className="flex-1 text-start">{viewOption.label}</span>
                  {viewOption.selected ? <SmallCheckIcon /> : null}
                </Button>
              </MenuItem>
            ))}
            <div className="my-1 border-t border-slate-200 dark:border-white/[15%]" />
            {toolbarActions.map((item) => (
              <MenuItem disabled={item.disabled} key={item.key}>
                <Button
                  data-element-id="artifact-toolbar-action-menu-item"
                  data-element-key={item.key}
                  type="button"
                  disabled={item.disabled}
                  variant="menuRow"
                  className="disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={item.onClick}
                >
                  {item.icon}
                  <span className="flex-1 text-start">{item.label}</span>
                </Button>
              </MenuItem>
            ))}
          </ArtifactToolbar>
        </Menu>
        {navbarTrailingActions ? (
          <div className="flex shrink-0 sm:hidden">{navbarTrailingActions}</div>
        ) : null}
      </ArtifactPreviewToolbar>
      <ArtifactPreviewBody fillViewport={fillViewport!}>
        {html === null ? (
          <div className="text-gray-500 dark:text-gray-400 flex items-center justify-center absolute inset-0">
            <LoadingSpinner />
          </div>
        ) : null}
        {isShowingCode ? (
          <Highlight
            customStyle={{
              lineHeight: "1.25em",
              fontSize: "0.875em",
              height: fillViewport ? "100%" : frameHeight,
              maxHeight: fillViewport ? "100%" : frameHeight,
              margin: 0,
              overflow: "auto",
              boxSizing: "border-box",
            }}
            language="html"
          >
            {html || ""}
          </Highlight>
        ) : (
          <ArtifactPreviewPage
            style={{
              height: fillViewport ? "100%" : frameHeight,
            }}
            fillViewport={fillViewport!}
            ref={iframeRef}
            title={translate("Artifact preview")}
          />
        )}
      </ArtifactPreviewBody>
    </ArtifactPreviewLayout>
  );
}

function ArtifactToolbar(props: MenuPanelProps) {
  return (
    <MenuPanel
      transition
      surface="popupPlain"
      {...props}
      className={joinClassNames(
        "transition data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in rounded-xl p-2 [--anchor-gap:4px] z-[80] origin-top-right data-[closed]:scale-95 data-[enter]:duration-100 data-[leave]:duration-75",
        props.className,
      )}
    />
  );
}

type ArtifactPreviewLayoutProps = Omit<ComponentProps<"div">, "fillViewport"> & {
  fillViewport: boolean;
};

function ArtifactPreviewLayout({ fillViewport, ...props }: ArtifactPreviewLayoutProps) {
  return (
    <div
      className={fillViewport ? "flex h-full min-h-0 flex-col overflow-hidden" : ""}
      {...props}
    />
  );
}

type ArtifactPreviewToolbarProps = Omit<ComponentProps<"div">, "fillViewport"> & {
  fillViewport: boolean;
};

function ArtifactPreviewToolbar({ fillViewport, ...props }: ArtifactPreviewToolbarProps) {
  return (
    <div
      className={
        fillViewport
          ? "flex shrink-0 items-center gap-2 border-b border-slate-900/10 px-3 py-1.5 dark:border-white/10"
          : "text-center flex items-center justify-end gap-2 mb-2 sm:mt-2"
      }
      {...props}
    />
  );
}

function ArtifactPreviewBody({
  fillViewport,
  ...props
}: Omit<ComponentProps<"div">, "fillViewport"> & { fillViewport: boolean }) {
  return (
    <div
      className={`relative ${fillViewport ? "min-h-0 flex-1 overflow-hidden" : "my-4"}`}
      {...props}
    />
  );
}

type ArtifactPreviewPageProps = Omit<ComponentProps<"iframe">, "fillViewport"> & {
  fillViewport: boolean;
};

function ArtifactPreviewPage({ fillViewport, ...props }: ArtifactPreviewPageProps) {
  return (
    <iframe
      sandbox="allow-scripts allow-modals"
      className={fillViewport ? "block h-full w-full border-0" : "w-full rounded-md"}
      {...props}
    />
  );
}
