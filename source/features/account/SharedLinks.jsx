import { SharedLinksSelectionBar } from "./SharedLinksSelectionBar.jsx";
import { SharedLinksTableHeader } from "./SharedLinksTableHeader.jsx";
import { SharedLinkRow } from "./SharedLinkRow.jsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { shareTypes } from "../backup/dataTypes.js";
import { getApiOrigin } from "../../services/api/appUrls.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";

import { DividedTable } from "../../shared/ui/common/DividedTable.jsx";

import { BackButton } from "./ui/BackButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { CenteredErrorNote } from "../../shared/ui/layout/CenteredErrorNote.jsx";

import { UnderlinedTabButton } from "../../shared/ui/buttons/UnderlinedTabButton.jsx";
import { SharedLinksTypeList } from "./SharedLinksElements.jsx";

export function SharedLinks({ onBackButtonClicked }) {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isRevoking, setIsRevoking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [itemsByType, setItemsByType] = useState({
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
  const items = [
    {
      label: <Trans id="8Q-lLG" /* Chats */ />,
      id: shareTypes.CHAT,
    },
    {
      label: <Trans id="uHkL3b" /* AI Agents */ />,
      id: shareTypes.CHARACTER,
    },
    {
      label: <Trans id="ohUJJM" /* Plugins */ />,
      id: shareTypes.PLUGIN,
    },
    {
      label: <Trans id="4_xiC_" /* Artifacts */ />,
      id: shareTypes.ARTIFACT,
    },
  ];
  const [chat, setChat] = useState(shareTypes.CHAT);
  useEffect(() => {
    (async () => {
      try {
        setIsRevoking(true);
        setErrorMessage(null);
        const response = await fetch(
          getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            `/api/shared-links?type=${chat}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
            },
          },
        );
        if (!response.ok) throw Error("Error on getting shared links");
        const json = await response.json();
        setItemsByType((previousRecord) => ({
          ...previousRecord,
          [chat]: json,
        }));
      } catch (error) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        console.error("Error on getting shared links", error);
      } finally {
        setSelectedIDs({});
        setIsRevoking(false);
      }
    })();
    return () => {
      setSelectedIDs({});
      setSort({
        sortBy: "sharedAt",
        order: "desc",
      });
      setDeletingItemID(null);
    };
  }, [chat, chatRuntimeContext.serverHostConfig, i18n]);
  const selectAll = (checked = true) => {
    setSelectedIDs(
      itemsByType[chat].reduce(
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
    setIsLoading(true);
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
            type: chat,
            isDeleteAll,
          }),
        },
      );
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      const json = await response.json();
      setItemsByType((previousRecord) => ({
        ...previousRecord,
        [chat]: json,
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
      setIsLoading(false);
      setSelectedIDs({});
    }
  };
  const changeSort = async (sortBy) => {
    setIsLoading(true);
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
    setIsLoading(false);
  };
  const length = Object.values(selectedIDs).filter(Boolean).length;
  const sortedItems = useMemo(
    () =>
      [...itemsByType[chat]].sort((left, right) =>
        sort.sortBy === "createdAt"
          ? sort.order === "asc"
            ? new Date(left.createdAt) - new Date(right.createdAt)
            : new Date(right.createdAt) - new Date(left.createdAt)
          : sort.order === "asc"
            ? (right.title || "").localeCompare(left.title || "")
            : (left.title || "").localeCompare(right.title || ""),
      ),
    [sort, itemsByType, chat],
  );
  const sortedLinksCount = sortedItems.length;
  return (
    <Column gapY="4" className="min-h-[450px]">
      <Column gapY="4">
        <BackButton
          data-element-id="shared-links-back-button"
          onClick={() => {
            onBackButtonClicked();
          }}
        >
          <Trans id="h4ON-K" /* Back to Cloud Sync & Backup */ />
        </BackButton>
        <Heading level={3} scale="xl" weight="bold">
          <Trans id="4-XAJf" /* Shared Links */ />
        </Heading>
      </Column>
      <SharedLinksTypeList
        data-element-id="shared-links-type-list"
        role="tablist"
        opacity={isLoading ? "muted" : undefined}
      >
        {items.map((item) => (
          <Row as="li" justify="end" key={item.id} align="none">
            <UnderlinedTabButton
              data-element-id="shared-links-type-tab"
              data-element-key={item.id}
              className={joinClassNames(
                "py-4 border-b-2",
                chat === item.id
                  ? "border-blue-600 text-blue-600 disabled:border-neutral-400 dark:border-blue-500 dark:text-blue-500"
                  : "border-transparent text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500",
              )}
              onClick={() => setChat(item.id)}
              disabled={isRevoking}
            >
              <Text scale="sm" weight="semibold">
                {item.label}
              </Text>
            </UnderlinedTabButton>
          </Row>
        ))}
      </SharedLinksTypeList>
      {errorMessage ? <CenteredErrorNote>{errorMessage}</CenteredErrorNote> : null}
      {sortedItems.length > 0 ? (
        <Stack layout="column" gapY="4" opacity={isLoading ? "muted" : undefined}>
          <SharedLinksSelectionBar
            selectedCount={length}
            isDisabled={isRevoking}
            sortedLinksCount={sortedLinksCount}
            selectAll={selectAll}
            deleteSharedLinks={deleteSharedLinks}
            isLoading={isLoading}
            deletingId={deletingItemID}
          />
          <Stack overflow="auto">
            <DividedTable data-element-id="shared-links-list">
              <SharedLinksTableHeader
                selectedCount={length}
                sortedItems={sortedItems}
                selectAll={selectAll}
                changeSort={changeSort}
                sort={sort}
              />
              <SharedLinkRow
                sortedItems={sortedItems}
                selectedIDs={selectedIDs}
                toggleSelected={toggleSelected}
                chat={chat}
                deletingItemID={deletingItemID}
                setDeletingItemID={setDeletingItemID}
                deleteSharedLinks={deleteSharedLinks}
              />
            </DividedTable>
          </Stack>
        </Stack>
      ) : isRevoking || errorMessage ? (
        errorMessage ? null : (
          <Stack pt="8" pb="8" layout="row" align="center" justify="center">
            <LoadingSpinner />
          </Stack>
        )
      ) : (
        <Stack tone="bodyLight" pb="8" pt="8" textAlign="center">
          <Trans id="Ev2r9A" /* No results */ />
        </Stack>
      )}
    </Column>
  );
}
