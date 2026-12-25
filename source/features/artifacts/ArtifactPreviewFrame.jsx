import { Row } from "../../shared/ui/Row.jsx";
import {
  ArtifactWarningIcon,
  ArtifactViewSwitch,
  ArtifactToolbar,
  ArtifactMenuDivider,
  ArtifactLoading,
} from "./ArtifactPreviewAndToolbarElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  BUTTON_BASE_CLASS,
  TAB_BUTTON_ACTIVE_CLASS,
  TAB_BUTTON_HOVER_CLASS,
  MENU_ITEM_CLASS,
} from "../../shared/ui/TabButtonStyles.js";
import { DISABLED_CLASSES } from "./disabledClasses.js";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.jsx";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.jsx";
import { MenuItem } from "@headlessui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { SmallCheckIcon } from "./ui/SmallCheckIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Highlight } from "../chat/conversation/Highlight.jsx";
import { useLingui } from "@lingui/react";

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
}) {
  const { _ } = useLingui();
  return (
    <div className={fillViewport ? "flex h-full min-h-0 flex-col overflow-hidden" : ""}>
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
                viewOption.selected ? TAB_BUTTON_ACTIVE_CLASS : TAB_BUTTON_HOVER_CLASS,
              )}
              onClick={viewOption.onClick}
              key={viewOption.key}
            >
              {viewOption.icon}
              <span>{viewOption.label}</span>
            </button>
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
            {toolbarActions.map((item) => (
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
        className={joinClassNames(fillViewport ? "min-h-0 flex-1 overflow-hidden" : "my-4")}
      >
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
          <iframe
            style={{
              height: fillViewport ? "100%" : frameHeight,
            }}
            className={fillViewport ? "block h-full w-full border-0" : "w-full rounded-md"}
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
