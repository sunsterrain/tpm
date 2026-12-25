import { ManageSharedLinksSelectionBar } from "./ManageSharedLinksSelectionBar.jsx";
import { ManageSharedLinksTableHeader } from "./ManageSharedLinksTableHeader.jsx";
import { ManageSharedLinkRow } from "./ManageSharedLinkRow.jsx";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";

import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { shareTypes } from "../../backup/dataTypes.js";
import { getApiOrigin } from "../../../services/api/appUrls.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../../../shared/ui/Stack.jsx";

import { InlineRow } from "../../../shared/ui/InlineRow.jsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

import { CenteredErrorNote } from "../../../shared/ui/layout/CenteredErrorNote.jsx";
import { CenteredLoadingArea } from "../../../shared/ui/layout/CenteredLoadingArea.jsx";

import {
  ManageSharedLinksTypeTab,
  SharedLinksLoadingOverlay,
  SharedLinksTable,
  SharedLinksTabs,
  SharedLinksToolbar,
} from "./ManageSharedLinksElements.jsx";

export function ManageSharedLinks({ open, setOpen, initialType }) {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isLoading, setIsLoading] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [linksByType, setLinksByType] = useState({
    [shareTypes.CHAT]: [],
    [shareTypes.PLUGIN]: [],
    [shareTypes.CHARACTER]: [],
    [shareTypes.ARTIFACT]: [],
  });
  const [deletingItemID, setDeletingItemID] = useState(null);
  const [selectedIDs, setSelectedIDs] = useState({});
  const [sort, setSort] = useState({
    sortBy: "createdAt",
    order: "desc",
  });
  const [character, setCharacter] = useState(initialType || shareTypes.CHAT);
  useEffect(() => {
    const loadSharedLinks = async () => {
      try {
        setIsLoading(true);
        setErrorMessage(null);
        const response = await fetch(
          getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            `/api/shared-links?type=${character}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
            },
          },
        );
        if (!response.ok) throw Error("Error on getting shared links");
        const json = await response.json();
        setLinksByType((previousRecord) => ({
          ...previousRecord,
          [character]: json,
        }));
      } catch (error) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        console.error("Error on getting shared links", error);
      } finally {
        setSelectedIDs({});
        setIsLoading(false);
      }
    };
    if (open) {
      loadSharedLinks();
    }
    return () => {
      setSelectedIDs({});
      setSort({
        sortBy: "sharedAt",
        order: "desc",
      });
      setDeletingItemID(null);
    };
  }, [open, character, chatRuntimeContext.serverHostConfig, i18n]);
  const updateRecord = (checked = true) => {
    setSelectedIDs(
      linksByType[character].reduce(
        (accumulator, item) => ({
          ...accumulator,
          [item.id]: checked,
        }),
        {},
      ),
    );
  };
  const toggleSelected = (id) => {
    setSelectedIDs({
      ...selectedIDs,
      [id]: !selectedIDs[id],
    });
  };
  const deleteSharedLinks = async ({ ids, isDeleteAll }) => {
    setIsBusy(true);
    setErrorMessage(null);
    try {
      const response = await fetch(
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) + "/api/shared-links",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
          method: "POST",
          body: JSON.stringify({
            ids,
            type: character,
            isDeleteAll,
          }),
        },
      );
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      const json = await response.json();
      setLinksByType((previousRecord) => ({
        ...previousRecord,
        [character]: json,
      }));
      toast.success(
        CoreI18n._({
          id: "uNTuV6" /* Deleted successfully! */,
        }),
      );
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    } finally {
      setIsBusy(false);
      setSelectedIDs({});
    }
  };
  const toggleSort = async (sortBy) => {
    setIsBusy(true);
    setSort(
      sort?.sortBy === sortBy
        ? {
            sortBy,
            order: sort.order === "asc" ? "desc" : sort.order ? null : "asc",
          }
        : {
            sortBy,
            order: "asc",
          },
    );
    setIsBusy(false);
  };
  const length = Object.values(selectedIDs).filter(Boolean).length;
  const items = useMemo(
    () =>
      [...linksByType[character]].sort((left, right) =>
        sort.sortBy === "createdAt"
          ? sort.order === "asc"
            ? new Date(left.createdAt) - new Date(right.createdAt)
            : new Date(right.createdAt) - new Date(left.createdAt)
          : sort.order === "asc"
            ? (right.title || "").localeCompare(left.title || "")
            : (left.title || "").localeCompare(right.title || ""),
      ),
    [sort, linksByType, character],
  );
  return (
    <AppDialog
      data-element-id="manage-shared-links-dialog"
      size="3xl"
      open={open}
      setOpen={setOpen}
      title={CoreI18n._({
        id: "4-XAJf" /* Shared Links */,
      })}
      position="top"
      closeButtonClassName={isBusy ? "opacity-50" : ""}
    >
      {isBusy && <SharedLinksLoadingOverlay />}
      <SharedLinksToolbar opacity={isBusy ? "muted" : undefined}>
        <Stack mx="auto" overflow="hidden">
          <SharedLinksTabs>
            {[
              {
                label: <Trans id="8Q-lLG" /* Chats */ />,
                value: shareTypes.CHAT,
              },
              {
                label: <Trans id="uHkL3b" /* AI Agents */ />,
                value: shareTypes.CHARACTER,
              },
              {
                label: <Trans id="ohUJJM" /* Plugins */ />,
                value: shareTypes.PLUGIN,
              },
              {
                label: <Trans id="4_xiC_" /* Artifacts */ />,
                value: shareTypes.ARTIFACT,
              },
            ].map((item) => (
              <ManageSharedLinksTypeTab
                data-element-id="manage-shared-links-type-tab"
                data-element-key={item.value}
                onClick={() => setCharacter(item.value)}
                className={joinClassNames(
                  "disabled:pointer-events-none",
                  character === item.value
                    ? "bg-blue-100 hover:bg-blue-200 text-black border-blue-500 dark:bg-gray-700 dark:text-white"
                    : "bg-gray-100 hover:bg-gray-200 border-transparent dark:bg-gray-800 dark:text-gray-300 text-gray-700",
                )}
                disabled={isLoading}
                key={item.value}
              >
                <InlineRow justify="center" gap="2">
                  {item.label}
                </InlineRow>
              </ManageSharedLinksTypeTab>
            ))}
          </SharedLinksTabs>
        </Stack>
      </SharedLinksToolbar>
      {errorMessage && <CenteredErrorNote>{errorMessage}</CenteredErrorNote>}
      {items.length > 0 ? (
        <div className={joinClassNames(isBusy ? "opacity-70" : "")}>
          <ManageSharedLinksSelectionBar
            selectedCount={length}
            isDisabled={isLoading}
            items={items}
            updateRecord={updateRecord}
            isBusy={isBusy}
            deletingItemID={deletingItemID}
            deleteSharedLinks={deleteSharedLinks}
            selectedIDs={selectedIDs}
          />
          <Stack overflow="auto" mt="3">
            <SharedLinksTable>
              <ManageSharedLinksTableHeader
                selectedCount={length}
                items={items}
                updateRecord={updateRecord}
                toggleSort={toggleSort}
                sort={sort}
              />
              <ManageSharedLinkRow
                items={items}
                selectedIDs={selectedIDs}
                toggleSelected={toggleSelected}
                character={character}
                deletingItemID={deletingItemID}
                setDeletingItemID={setDeletingItemID}
                deleteSharedLinks={deleteSharedLinks}
              />
            </SharedLinksTable>
          </Stack>
        </div>
      ) : isLoading || errorMessage ? (
        errorMessage ? null : (
          <CenteredLoadingArea>
            <LoadingSpinner />
          </CenteredLoadingArea>
        )
      ) : (
        <Stack pb="8" pt="8" textAlign="center">
          <Trans id="1dhpFr" /* No results. */ />
        </Stack>
      )}
    </AppDialog>
  );
}
