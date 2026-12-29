import { ArtifactPreviewPage } from "./ArtifactPreviewFrameElements.tsx";
import { ArtifactPreviewBody } from "./ArtifactPreviewFrameElements.tsx";
import { ArtifactPreviewToolbar } from "./ArtifactPreviewFrameElements.tsx";
import { ArtifactPreviewLayout } from "./ArtifactPreviewFrameElements.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { Row } from "../../shared/ui/Row.tsx";
import {
  ArtifactWarningIcon,
  ArtifactViewSwitch,
  ArtifactToolbar,
  ArtifactMenuDivider,
  ArtifactLoading,
} from "./ArtifactPreviewAndToolbarElements.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS } from "../../shared/ui/TabButtonStyles.ts";
import { DISABLED_CLASSES } from "./disabledClasses.ts";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.tsx";
import { MenuItem } from "@headlessui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { SmallCheckIcon } from "./ui/SmallCheckIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Highlight } from "../chat/conversation/Highlight.tsx";
import { useLingui } from "@lingui/react";
import type { ReactNode, RefObject } from "react";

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
  const { _ } = useLingui();
  return (
    <ArtifactPreviewLayout fillViewport={fillViewport!}>
      <ArtifactPreviewToolbar fillViewport={fillViewport!}>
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
            {...tooltip(
              _({
                id: "KyRC1f" /* Some attachments are not available. This artifact may be incomplete. */,
              }),
            )}
          />
        ) : null}
        <ArtifactViewSwitch>
          {viewOptions!.map((viewOption: any) => (
            <Button
              data-element-id="artifact-toolbar-view-button"
              data-element-key={viewOption.key}
              type="button"
              aria-pressed={viewOption.selected}
              variant="tabBase"
              px="2.5"
              tone="strong"
              fill={viewOption.selected ? "slateGlassStrong" : undefined}
              hoverFill={viewOption.selected ? undefined : "glassSoft"}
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
        </ArtifactViewSwitch>
        <Dropdown pushEnd noShrink className="sm:hidden">
          <MenuTrigger
            data-element-id="artifact-toolbar-menu-button"
            aria-label={_({
              id: "H6MWgV" /* Artifact actions */,
            })}
            w="9"
            variant="tabBase"
            tabState="idle"
            className="data-[open]:bg-slate-900/20 dark:data-[open]:bg-white/20"
          >
            <MenuDotsIcon width="20px" height="20px" />
          </MenuTrigger>
          <ArtifactToolbar
            data-element-id="artifact-toolbar-menu"
            modal={false}
            anchor="bottom end"
            width="60"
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
                  <Text grow layout="start">
                    {viewOption.label}
                  </Text>
                  {viewOption.selected ? <SmallCheckIcon /> : null}
                </Button>
              </MenuItem>
            ))}
            <ArtifactMenuDivider />
            {toolbarActions.map((item) => (
              <MenuItem disabled={item.disabled} key={item.key}>
                <Button
                  data-element-id="artifact-toolbar-action-menu-item"
                  data-element-key={item.key}
                  type="button"
                  disabled={item.disabled}
                  variant="menuRow"
                  fadedWhenDisabled
                  blockedWhenDisabled
                  onClick={item.onClick}
                >
                  {item.icon}
                  <Text grow layout="start">
                    {item.label}
                  </Text>
                </Button>
              </MenuItem>
            ))}
          </ArtifactToolbar>
        </Dropdown>
        {navbarTrailingActions ? (
          <Row noShrink from="onlyPhone" align="none">
            {navbarTrailingActions}
          </Row>
        ) : null}
      </ArtifactPreviewToolbar>
      <ArtifactPreviewBody fillViewport={fillViewport!}>
        {html === null ? (
          <ArtifactLoading>
            <LoadingSpinner />
          </ArtifactLoading>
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
            title={_({
              id: "KJPQX4" /* Artifact preview */,
            })}
          />
        )}
      </ArtifactPreviewBody>
    </ArtifactPreviewLayout>
  );
}
