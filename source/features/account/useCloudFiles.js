import { useState, useRef, useEffect } from "react";
import { defaultCloudFilesSection } from "./accountHelpers.js";
import { DATA_TYPE_LABELS, resourceTypes } from "../backup/dataTypes.js";
import { getApiOrigin } from "../../services/api/appUrls.js";
import Cookies from "js-cookie";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";

/** The files in cloud storage: loading, sorting, paging, selecting, deleting and restoring them. */
export function useCloudFiles({ dataType, serverHostConfig, i18n, scheduleSync }) {
  const [isBusy, setIsBusy] = useState(false);
  const [deletingFileID, setDeletingFileID] = useState(null);
  const [deletingItemID, setDeletingItemID] = useState(null);
  const [pendingFileID, setPendingFileID] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState({});
  const [sort, setSort] = useState({
    sortBy: "syncedAt",
    order: "desc",
  });
  const [pageIndex, setPageIndex] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [totalSize, setTotalSize] = useState(0);
  const [errorMessage, setErrorMessage] = useState(null);
  const [cloudFiles, setCloudFiles] = useState([]);
  const [selectedDeletedType, setSelectedDeletedType] = useState(defaultCloudFilesSection);
  const deletedFilesRef = useRef({});
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isChangingDeletedType, setIsChangingDeletedType] = useState(false);
  const deleteAllConfirmPhrase = `delete all ${DATA_TYPE_LABELS[dataType]?.toLowerCase()}`;
  const showsDeletedFiles = dataType === resourceTypes.RECENTLY_DELETED;
  useEffect(() => {
    (async () => {
      setIsChangingDeletedType(true);
      await loadFiles({
        selectedType: dataType,
        selectedDeletedType,
      });
      setIsChangingDeletedType(false);
    })();
  }, []);
  useEffect(() => {
    if (!showsDeletedFiles) {
      deletedFilesRef.current = {};
      setSelectedDeletedType(defaultCloudFilesSection);
    }
  }, [showsDeletedFiles]);
  const updateSelectedFiles = (isSelected = true) => {
    setSelectedFiles(
      cloudFiles.reduce(
        (accumulator, item) => ({
          ...accumulator,
          [item.id]: isSelected,
        }),
        {},
      ),
    );
  };
  const toggleSelectedFile = (fileID) => {
    setSelectedFiles({
      ...selectedFiles,
      [fileID]: !selectedFiles[fileID],
    });
  };
  const changeSort = async (sortBy) => {
    setIsBusy(true);
    const options =
      sort?.sortBy === sortBy
        ? {
            sortBy,
            order: sort.order === "asc" ? "desc" : "asc",
          }
        : {
            sortBy,
            order: "asc",
          };
    setSort(options);
    setPageIndex(0);
    await loadFiles({
      sort: options,
      page: 0,
      selectedType: dataType,
      selectedDeletedType,
    });
    setIsBusy(false);
  };
  const changePage = async (page) => {
    setIsBusy(true);
    setPageIndex(page);
    setSelectedFiles({});
    setIsDeleteDialogOpen(false);
    await loadFiles({
      page,
      selectedType: dataType,
      selectedDeletedType,
    });
    setIsBusy(false);
  };
  const handleScheduleSync = async (files) => {
    setIsBusy(true);
    setErrorMessage(null);
    try {
      if (
        !(
          await fetch(getApiOrigin(serverHostConfig?.orgURL) + "/api/cloud/storage/delete", {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
            },
            method: "POST",
            body: JSON.stringify({
              ids: files.map((item) => item.id),
              type: dataType,
            }),
          })
        ).ok
      ) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      scheduleSync();
      loadFiles({
        selectedType: dataType,
      });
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
      setSelectedFiles({});
      setDeletingFileID(null);
    }
  };
  const deleteAllFiles = async () => {
    setIsBusy(true);
    setErrorMessage(null);
    setIsDeleting(true);
    try {
      if (
        !(
          await fetch(getApiOrigin(serverHostConfig?.orgURL) + "/api/cloud/storage/delete", {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
            },
            method: "POST",
            body: JSON.stringify({
              isDeleteAll: true,
              type: dataType,
            }),
          })
        ).ok
      ) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      scheduleSync();
      setPageIndex(0);
      await loadFiles({
        selectedType: dataType,
        page: 0,
      });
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
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setSelectedFiles({});
    }
  };
  const deleteCloudFiles = async (files) => {
    setIsBusy(true);
    setErrorMessage(null);
    try {
      if (
        !(
          await fetch(getApiOrigin(serverHostConfig?.orgURL) + "/api/cloud/storage/restore", {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
            },
            method: "POST",
            body: JSON.stringify({
              ids: files.map((item) => item.id),
              type: selectedDeletedType,
            }),
          })
        ).ok
      ) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      scheduleSync();
      const result = await loadFiles({
        selectedType: dataType,
        selectedDeletedType,
      });
      if (!result.items?.length && pageIndex > 0) {
        setPageIndex(pageIndex - 1);
        await loadFiles({
          page: pageIndex - 1,
          selectedType: dataType,
          selectedDeletedType,
        });
      }
      toast.success(
        CoreI18n._({
          id: "wg0w_G" /* Restored successfully! */,
        }),
      );
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    } finally {
      setIsBusy(false);
      setSelectedFiles({});
    }
  };
  const restoreFiles = async (files) => {
    setIsBusy(true);
    setErrorMessage(null);
    try {
      if (
        !(
          await fetch(
            getApiOrigin(serverHostConfig?.orgURL) + "/api/cloud/storage/permanent-delete",
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
              },
              method: "POST",
              body: JSON.stringify({
                ids: files.map((item) => item.id),
                type: selectedDeletedType,
              }),
            },
          )
        ).ok
      ) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      scheduleSync();
      const result = await loadFiles({
        selectedType: dataType,
        selectedDeletedType,
      });
      if (!result.items?.length && pageIndex > 0) {
        setPageIndex(pageIndex - 1);
        await loadFiles({
          page: pageIndex - 1,
          selectedType: dataType,
          selectedDeletedType,
        });
      }
      toast.success(
        CoreI18n._({
          id: "WUFbV_" /* Permanently deleted! */,
        }),
      );
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    } finally {
      setIsBusy(false);
      setSelectedFiles({});
      setDeletingItemID(null);
    }
  };
  function loadFiles(options = {}) {
    return fetchFiles({
      page: options.page ?? pageIndex,
      sort: options.sort ?? sort,
      selectedType: options.selectedType ?? dataType,
      selectedDeletedType: options.selectedDeletedType ?? selectedDeletedType,
    });
  }
  const fetchFiles = async ({ page, sort, selectedType, selectedDeletedType }) => {
    try {
      setErrorMessage(null);
      const response = await fetch(getApiOrigin(serverHostConfig?.orgURL) + "/api/cloud/storage", {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
        method: "POST",
        body: JSON.stringify({
          offset: 50 * page,
          limit: 50,
          orderBy: sort?.sortBy,
          orderDir: sort?.order,
          type: selectedType,
          deletedType: selectedType === resourceTypes.RECENTLY_DELETED ? selectedDeletedType : null,
        }),
      });
      if (!response.ok) throw Error("Error on getting storage data");
      const json = await response.json();
      setCloudFiles(json.items);
      setTotalCount(json.count);
      setTotalSize(json.totalSize);
      if (selectedType === resourceTypes.RECENTLY_DELETED) {
        const rememberLoadedPage = ({ deletedType, files, totalResult, totalSize, page, sort }) => {
          deletedFilesRef.current[deletedType] = {
            files,
            totalResult,
            totalSize,
            page,
            sort,
          };
        };
        rememberLoadedPage({
          deletedType: selectedDeletedType,
          files: json.items,
          totalResult: json.count,
          totalSize: json.totalSize,
          page,
          sort,
        });
      }
      return json;
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error("Error on getting storage data", error);
    } finally {
      setSelectedFiles({});
    }
  };
  const changeDeletedType = async (nextDeletedType) => {
    if (nextDeletedType === selectedDeletedType) return;
    setSelectedDeletedType(nextDeletedType);
    setSelectedFiles({});
    const cachedPage = deletedFilesRef.current[nextDeletedType];
    if (cachedPage) {
      setCloudFiles(cachedPage.files);
      setTotalCount(cachedPage.totalResult);
      setTotalSize(cachedPage.totalSize);
      setPageIndex(cachedPage.page);
      setSort(cachedPage.sort);
      return;
    }
    setPageIndex(0);
    setSort({
      sortBy: "deletedAt",
      order: "desc",
    });
    setCloudFiles([]);
    setTotalCount(0);
    setTotalSize(0);
    setIsChangingDeletedType(true);
    await loadFiles({
      page: 0,
      sort: {
        sortBy: "deletedAt",
        order: "desc",
      },
      selectedDeletedType: nextDeletedType,
    });
    setIsChangingDeletedType(false);
  };
  const selectedFileCount = Object.values(selectedFiles).filter(Boolean).length;
  const isDeletingEveryFile =
    cloudFiles.length > 0 && selectedFileCount === cloudFiles.length && !showsDeletedFiles;
  useEffect(() => {
    if (!isDeletingEveryFile && isDeleteDialogOpen) {
      setIsDeleteDialogOpen(false);
    }
  }, [isDeletingEveryFile, isDeleteDialogOpen]);
  useEffect(() => {
    if (!isDeleteDialogOpen) {
      setConfirmText("");
    }
  }, [isDeleteDialogOpen]);
  const pageCount = Math.ceil(totalCount / 50) - 1;
  return {
    isBusy,
    deletingFileID,
    setDeletingFileID,
    deletingItemID,
    setDeletingItemID,
    pendingFileID,
    setPendingFileID,
    selectedFiles,
    sort,
    pageIndex,
    totalCount,
    totalSize,
    errorMessage,
    cloudFiles,
    selectedDeletedType,
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    confirmText,
    setConfirmText,
    isDeleting,
    isChangingDeletedType,
    deleteAllConfirmPhrase,
    showsDeletedFiles,
    updateSelectedFiles,
    toggleSelectedFile,
    changeSort,
    changePage,
    handleScheduleSync,
    deleteAllFiles,
    deleteCloudFiles,
    restoreFiles,
    changeDeletedType,
    selectedFileCount,
    isDeletingEveryFile,
    pageCount,
  };
}
