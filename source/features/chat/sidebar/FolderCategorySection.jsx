import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";
import { Trans } from "@lingui/react";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { v4 as uuidv4 } from "uuid";
import { i18n } from "@lingui/core";
import { FolderPlusIcon } from "./FolderPlusIcon.jsx";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { FolderMenuTrigger } from "../ui/FolderMenuTrigger.jsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.jsx";
import { MenuItem } from "@headlessui/react";
import { asArray } from "../../../shared/utils/data.js";
import { ExpandVerticalIcon } from "../../../shared/icons/ExpandVerticalIcon.jsx";
import { CollapseVerticalIcon } from "../../../shared/icons/CollapseVerticalIcon.jsx";

export function FolderCategorySection({
  setFolderCategoryExpanded,
  resolvedSidebarTheme,
  folderCategoryExpanded,
  visibleFolders,
  setFolderList,
  setNewFolderIDs,
  folderList,
  setSavedFolderOpenState,
}) {
  return (
    <div
      onClick={() => {
        setFolderCategoryExpanded(
          (previousFolderCategoryExpanded) => !previousFolderCategoryExpanded,
        );
      }}
      data-element-id="folders-category-toggle-button"
      className={
        "jsx-7078ffb922cb3c38 " +
        (joinClassNames(
          resolvedSidebarTheme === "always-dark"
            ? "sm:hover:bg-white/10 sm:active:bg-white/15"
            : "sm:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:sm:hover:bg-white/10 dark:sm:active:bg-white/15",
          "flex items-center justify-between pe-0.5 rounded-lg",
        ) || "")
      }
    >
      <span
        className={
          "jsx-7078ffb922cb3c38 " +
          (joinClassNames(
            "cursor-default font-semibold text-sm px-2 py-2.5 flex items-center justify-start gap-2",
            resolvedSidebarTheme === "always-dark"
              ? "text-white"
              : "dark:text-slate-300 text-slate-900",
          ) || "")
        }
      >
        {folderCategoryExpanded ? (
          <ChevronDownIcon className="w-3 h-3" />
        ) : (
          <ChevronRightIcon className="w-3 h-3" />
        )}
        <span className="jsx-7078ffb922cb3c38">
          <Trans id="HSh8u_" /* Folders */ />
        </span>
        <span
          className={
            "jsx-7078ffb922cb3c38 " +
            (joinClassNames(
              resolvedSidebarTheme === "always-dark"
                ? "text-white/70 bg-white/10"
                : "text-slate-900/70 bg-slate-900/10 dark:text-white/70 dark:bg-white/10",
              "whitespace-nowrap text-xs h-4 px-1 rounded-full flex items-center justify-center",
            ) || "")
          }
        >
          {visibleFolders.filter((folder) => !folder.parentID).length}
        </span>
      </span>
      <CenteredRow className="jsx-7078ffb922cb3c38" px="2" gap="2">
        <SidebarThemedIconButton
          onClick={(event) => {
            event.stopPropagation();
            setFolderCategoryExpanded(true);
            const text = "fo-" + uuidv4();
            setFolderList((previousFolderList) => {
              const sorted = [...previousFolderList].sort(
                (left, right) => (left.order || 0) - (right.order || 0),
              );
              return [
                {
                  id: text,
                  title: i18n._({
                    id: "-VXUp8" /* New Project */,
                  }),
                  createdAt: new Date(),
                  updatedAt: new Date(),
                  syncedAt: null,
                },
                ...sorted,
              ].map((item, index) => ({
                ...item,
                order: index,
              }));
            });
            setFolderCategoryExpanded(true);
            setNewFolderIDs((previousNewFolderIDs) => new Set([...previousNewFolderIDs, text]));
          }}
          data-element-id="create-new-folder"
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "LVG0PJ" /* Create new folder */,
          })}
          icon={FolderPlusIcon}
          size="small"
          aria-label={i18n._({
            id: "LVG0PJ" /* Create new folder */,
          })}
        />
        <Dropdown position="relative" layout="inline" align="start">
          <FolderMenuTrigger
            data-element-id="sidebar-folders-menu-button"
            aria-label={i18n._({
              id: "oQ_KtC" /* Folder actions */,
            })}
            variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
            mutedText={resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"}
            className="group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <MoreVerticalIcon className="w-4 h-4" />
          </FolderMenuTrigger>
          <PopTransition>
            <FolderMenuPanel
              data-element-id="sidebar-folders-menu"
              modal={false}
              anchor="bottom end"
              className="ring-opacity-5"
            >
              <MenuItem>
                <button
                  data-element-id="sidebar-folders-expand-all-menu-item"
                  onClick={(event) => {
                    event.stopPropagation();
                    const folderIDs = asArray(folderList).map((folder) => folder.id);
                    const options = {};
                    folderIDs.forEach((item) => {
                      options[item] = true;
                    });
                    setSavedFolderOpenState((previousSavedFolderOpenState) => ({
                      ...previousSavedFolderOpenState,
                      ...options,
                    }));
                  }}
                  className={
                    "jsx-7078ffb922cb3c38 " +
                    (joinClassNames(
                      "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                      "group flex w-full items-center rounded-md px-2 py-2 text-sm",
                    ) || "")
                  }
                >
                  <ExpandVerticalIcon className="me-2 h-4 w-4" aria-hidden="true" />
                  <Trans id="OlAl5i" /* Expand all */ />
                </button>
              </MenuItem>
              <MenuItem>
                <button
                  data-element-id="sidebar-folders-collapse-all-menu-item"
                  onClick={(event) => {
                    event.stopPropagation();
                    const folderIDs = asArray(folderList).map((folder) => folder.id);
                    const options = {};
                    folderIDs.forEach((item) => {
                      options[item] = false;
                    });
                    setSavedFolderOpenState((previousSavedFolderOpenState) => ({
                      ...previousSavedFolderOpenState,
                      ...options,
                    }));
                  }}
                  className={
                    "jsx-7078ffb922cb3c38 " +
                    (joinClassNames(
                      "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                      "group flex w-full items-center rounded-md px-2 py-2 text-sm",
                    ) || "")
                  }
                >
                  <CollapseVerticalIcon className="me-2 h-4 w-4" aria-hidden="true" />
                  <Trans id="qvWGzP" /* Collapse all */ />
                </button>
              </MenuItem>
            </FolderMenuPanel>
          </PopTransition>
        </Dropdown>
      </CenteredRow>
    </div>
  );
}
