import { SidebarSectionTitle } from "./SidebarSectionTitle.jsx";
import { FolderCategoryHeader } from "./FolderCategorySectionElements.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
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
import { FolderMenuItem } from "../ui/FolderMenuItem.jsx";
import { asArray } from "../../../shared/utils/data.ts";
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
  const setAllFoldersOpen = (isOpen) => {
    const openStates = Object.fromEntries(asArray(folderList).map((folder) => [folder.id, isOpen]));
    setSavedFolderOpenState((previousSavedFolderOpenState) => ({
      ...previousSavedFolderOpenState,
      ...openStates,
    }));
  };
  return (
    <FolderCategoryHeader
      onClick={() => {
        setFolderCategoryExpanded(
          (previousFolderCategoryExpanded) => !previousFolderCategoryExpanded,
        );
      }}
      data-element-id="folders-category-toggle-button"
      alwaysDark={resolvedSidebarTheme === "always-dark"}
    >
      <SidebarSectionTitle
        layout="rowStart"
        scale="sm"
        gap="2"
        py="2.5"
        cursor="default"
        alwaysDark={resolvedSidebarTheme === "always-dark"}
      >
        {folderCategoryExpanded ? <ChevronDownIcon size="3" /> : <ChevronRightIcon size="3" />}
        <span>
          <Trans id="HSh8u_" /* Folders */ />
        </span>
        <Text
          layout="row"
          scale="xs"
          nowrap
          rounded="full"
          px="1"
          h="4"
          justify="center"
          tone={resolvedSidebarTheme === "always-dark" ? "white/70" : "slate-900/70 | white/70"}
          fill={resolvedSidebarTheme === "always-dark" ? "whiteGlass" : "slateGlass"}
        >
          {visibleFolders.filter((folder) => !folder.parentID).length}
        </Text>
      </SidebarSectionTitle>
      <CenteredRow px="2" gap="2">
        <SidebarThemedIconButton
          onClick={(event) => {
            event.stopPropagation();
            setFolderCategoryExpanded(true);
            const folderID = "fo-" + uuidv4();
            setFolderList((previousFolderList) => {
              const orderedFolders = [...previousFolderList].sort(
                (left, right) => (left.order || 0) - (right.order || 0),
              );
              return [
                {
                  id: folderID,
                  title: i18n._({
                    id: "-VXUp8" /* New Project */,
                  }),
                  createdAt: new Date(),
                  updatedAt: new Date(),
                  syncedAt: null,
                },
                ...orderedFolders,
              ].map((item, index) => ({
                ...item,
                order: index,
              }));
            });
            setFolderCategoryExpanded(true);
            setNewFolderIDs((previousNewFolderIDs) => new Set([...previousNewFolderIDs, folderID]));
          }}
          data-element-id="create-new-folder"
          {...tooltip(
            i18n._({
              id: "LVG0PJ" /* Create new folder */,
            }),
          )}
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
            <MoreVerticalIcon size="4" />
          </FolderMenuTrigger>
          <PopTransition>
            <FolderMenuPanel
              data-element-id="sidebar-folders-menu"
              modal={false}
              anchor="bottom end"
              className="ring-opacity-5"
            >
              <FolderMenuItem
                icon={ExpandVerticalIcon}
                data-element-id="sidebar-folders-expand-all-menu-item"
                onSelect={() => setAllFoldersOpen(true)}
              >
                <Trans id="OlAl5i" /* Expand all */ />
              </FolderMenuItem>
              <FolderMenuItem
                icon={CollapseVerticalIcon}
                data-element-id="sidebar-folders-collapse-all-menu-item"
                onSelect={() => setAllFoldersOpen(false)}
              >
                <Trans id="qvWGzP" /* Collapse all */ />
              </FolderMenuItem>
            </FolderMenuPanel>
          </PopTransition>
        </Dropdown>
      </CenteredRow>
    </FolderCategoryHeader>
  );
}
