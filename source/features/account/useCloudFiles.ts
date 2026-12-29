import type { I18n } from "@lingui/core";
import { useState, useRef, useEffect } from "react";
import { defaultCloudFilesSection } from "./accountHelpers.ts";
import { DATA_TYPE_LABELS, resourceTypes } from "../backup/dataTypes.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { createCloudFileActions, postCloudStorage } from "./cloudFileActions.ts";
import type { HostConfig } from "../../shared/types";
import type { SetStateAction } from "react";

const FILES_PER_PAGE = 50;

/** The files in cloud storage: loading, sorting, paging, selecting, deleting and restoring them. */
export function useCloudFiles({
  dataType,
  serverHostConfig,
  i18n,
  scheduleSync,
}: {
  dataType: string;
  serverHostConfig: HostConfig;
  i18n: I18n;
  scheduleSync: () => void;
}) {
  const [isBusy, setIsBusy] = useState(false);
  const [deletingFileID, setDeletingFileID] = useState<string | null>(null);
  const [deletingItemID, setDeletingItemID] = useState<string | null>(null);
  const [pendingFileID, setPendingFileID] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<Record<string, any>>({});
  const [sort, setSort] = useState({
    sortBy: "syncedAt",
    order: "desc",
  });
  const [pageIndex, setPageIndex] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [totalSize, setTotalSize] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [cloudFiles, setCloudFiles] = useState<any[]>([]);
  const [selectedDeletedType, setSelectedDeletedType] = useState(defaultCloudFilesSection);
  const deletedFilesRef = useRef<Record<string, any>>({});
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
      cloudFiles.reduce<Record<string, any>>(
        (accumulator, item) => ({
          ...accumulator,
          [item.id]: isSelected,
        }),
        {},
      ),
    );
  };
  const toggleSelectedFile = (fileID: string) => {
    setSelectedFiles({
      ...selectedFiles,
      [fileID]: !selectedFiles[fileID],
    });
  };
  const changeSort = async (sortBy: any) => {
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
  const changePage = async (page: SetStateAction<number>) => {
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
  const { deleteFiles, deleteAllFiles, restoreFiles, permanentlyDeleteFiles } =
    createCloudFileActions({
      dataType,
      selectedDeletedType,
      pageIndex,
      serverHostConfig,
      i18n,
      scheduleSync,
      loadFiles,
      setIsBusy,
      setErrorMessage,
      setSelectedFiles,
      setPageIndex,
      setIsDeleting,
      setIsDeleteDialogOpen,
      setDeletingFileID,
      setDeletingItemID,
    });
  function loadFiles(options: Record<string, any> = {}) {
    return fetchFiles({
      page: options.page ?? pageIndex,
      sort: options.sort ?? sort,
      selectedType: options.selectedType ?? dataType,
      selectedDeletedType: options.selectedDeletedType ?? selectedDeletedType,
    });
  }
  const fetchFiles = async ({
    page,
    sort,
    selectedType,
    selectedDeletedType,
  }: {
    page: any;
    sort: any;
    selectedType: any;
    selectedDeletedType: any;
  }) => {
    try {
      setErrorMessage(null);
      const response = await postCloudStorage(serverHostConfig, "", {
        offset: FILES_PER_PAGE * page,
        limit: FILES_PER_PAGE,
        orderBy: sort?.sortBy,
        orderDir: sort?.order,
        type: selectedType,
        deletedType: selectedType === resourceTypes.RECENTLY_DELETED ? selectedDeletedType : null,
      });
      if (!response.ok) throw Error("Error on getting storage data");
      const json = await response.json();
      setCloudFiles(json.items);
      setTotalCount(json.count);
      setTotalSize(json.totalSize);
      if (selectedType === resourceTypes.RECENTLY_DELETED) {
        deletedFilesRef.current[selectedDeletedType] = {
          files: json.items,
          totalResult: json.count,
          totalSize: json.totalSize,
          page,
          sort,
        };
      }
      return json;
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage as any));
      console.error("Error on getting storage data", error);
    } finally {
      setSelectedFiles({});
    }
  };
  const changeDeletedType = async (nextDeletedType: string) => {
    if (nextDeletedType === selectedDeletedType) return;
    setSelectedDeletedType(nextDeletedType);
    setSelectedFiles({});
    const cachedPage = deletedFilesRef.current[nextDeletedType!];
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
  const pageCount = Math.ceil(totalCount / FILES_PER_PAGE) - 1;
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
    deleteFiles,
    deleteAllFiles,
    restoreFiles,
    permanentlyDeleteFiles,
    changeDeletedType,
    selectedFileCount,
    isDeletingEveryFile,
    pageCount,
  };
}
