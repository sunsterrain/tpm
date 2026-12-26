import { useState, useEffect, useMemo } from "react";
import { fetchAsCloudUser } from "../../../services/api/fetchAsCloudUser.js";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";
import { shareTypes } from "../../backup/dataTypes.js";
import { getApiOrigin } from "../../../services/api/appUrls.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { Trans, useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";

/** Types of shared links in the order their tabs are shown. */
export const sharedLinkTypes = [
  { label: <Trans id="8Q-lLG" /* Chats */ />, value: shareTypes.CHAT },
  { label: <Trans id="uHkL3b" /* AI Agents */ />, value: shareTypes.CHARACTER },
  { label: <Trans id="ohUJJM" /* Plugins */ />, value: shareTypes.PLUGIN },
  { label: <Trans id="4_xiC_" /* Artifacts */ />, value: shareTypes.ARTIFACT },
];

/**
 * Loads, sorts, selects and deletes the signed-in user's shared links of one type at a time.
 * `isLoading` is true while a list loads, `isUpdating` while links are deleted or re-sorted.
 */
export function useSharedLinks({ open = true, initialType = shareTypes.CHAT } = {}) {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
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
  const [shareType, setShareType] = useState(initialType);
  useEffect(() => {
    const loadSharedLinks = async () => {
      try {
        setIsLoading(true);
        setErrorMessage(null);
        const response = await fetchAsCloudUser(
          getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            `/api/shared-links?type=${shareType}`,
        );
        if (!response.ok) throw Error("Error on getting shared links");
        const json = await response.json();
        setLinksByType((previousRecord) => ({
          ...previousRecord,
          [shareType]: json,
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
  }, [open, shareType, chatRuntimeContext.serverHostConfig, i18n]);
  const selectAll = (checked = true) => {
    setSelectedIDs(
      linksByType[shareType].reduce(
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
    setIsUpdating(true);
    setErrorMessage(null);
    try {
      const response = await fetchAsCloudUser(
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) + "/api/shared-links",
        {
          method: "POST",
          body: {
            ids,
            type: shareType,
            isDeleteAll,
          },
        },
      );
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      const json = await response.json();
      setLinksByType((previousRecord) => ({
        ...previousRecord,
        [shareType]: json,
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
      setIsUpdating(false);
      setSelectedIDs({});
    }
  };
  const changeSort = async (sortBy) => {
    setIsUpdating(true);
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
    setIsUpdating(false);
  };
  const selectedCount = Object.values(selectedIDs).filter(Boolean).length;
  const links = useMemo(
    () =>
      [...linksByType[shareType]].sort((left, right) =>
        sort.sortBy === "createdAt"
          ? sort.order === "asc"
            ? new Date(left.createdAt) - new Date(right.createdAt)
            : new Date(right.createdAt) - new Date(left.createdAt)
          : sort.order === "asc"
            ? (right.title || "").localeCompare(left.title || "")
            : (left.title || "").localeCompare(right.title || ""),
      ),
    [sort, linksByType, shareType],
  );
  return {
    isLoading,
    isUpdating,
    errorMessage,
    shareType,
    setShareType,
    links,
    sort,
    changeSort,
    selectedIDs,
    selectedCount,
    selectAll,
    toggleSelected,
    deletingItemID,
    setDeletingItemID,
    deleteSharedLinks,
  };
}
