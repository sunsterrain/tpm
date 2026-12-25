import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { CloudFilesClearSelectionButton } from "./CloudFilesViews/CloudFilesClearSelectionButton.jsx";
import { CloudFilesSelectAllCheckbox } from "./CloudFilesViews/CloudFilesSelectAllCheckbox.jsx";
import { defaultCloudFilesSection, messageFWsBTs } from "../Account.jsx";
import {
  DATA_TYPE_LABELS,
  resourceTypes,
  getApiOrigin,
  DATA_TYPE_LABEL_MESSAGES,
  RESOURCE_TYPE_LABEL_MESSAGES,
} from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
import "lodash/range";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { ErrorMessage } from "../components/ui/ErrorMessage.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { YellowNoticeColumn } from "../components/common/YellowNoticeColumn.jsx";
import { BackButton } from "../components/blocks/BackButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function CloudFiles({ dataType, onBackButtonClicked }) {
  const { scheduleSync, syncStats } = useSession();
  const { i18n } = useLingui();
  const numberFormat = new Intl.NumberFormat(i18n.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false,
  });
  const serverHostConfig = useServerHostConfig();
  const [isBusy, setIsBusy] = useState(false);
  const [state, setState] = useState(null);
  const [id, setId] = useState(null);
  const [pendingFileID, setPendingFileID] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState({});
  const [sort, setSort] = useState({
    sortBy: "syncedAt",
    order: "desc",
  });
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [totalSize, setTotalSize] = useState(0);
  const [errorMessage, setErrorMessage] = useState(null);
  const [items, setItems] = useState([]);
  const [selectedDeletedType, setSelectedDeletedType] = useState(
    defaultCloudFilesSection,
  );
  const ref = useRef({});
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const text = `delete all ${DATA_TYPE_LABELS[dataType]?.toLowerCase()}`;
  const matches = dataType === resourceTypes.RECENTLY_DELETED;
  useEffect(() => {
    (async () => {
      setIsDisabled(true);
      await loadFiles({
        selectedType: dataType,
        selectedDeletedType,
      });
      setIsDisabled(false);
    })();
  }, []);
  useEffect(() => {
    if (!matches) {
      ref.current = {};
      setSelectedDeletedType(defaultCloudFilesSection);
    }
  }, [matches]);
  const updateSelectedFiles = (isSelected = true) => {
    setSelectedFiles(
      items.reduce(
        (accumulator, item) => ({
          ...accumulator,
          [item.id]: isSelected,
        }),
        {},
      ),
    );
  };
  const updateSelectedFiles2 = (fileID) => {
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
    setCount(0);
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
    setCount(page);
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
          await fetch(
            getApiOrigin(serverHostConfig?.orgURL) +
              "/api/cloud/storage/delete",
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
              },
              method: "POST",
              body: JSON.stringify({
                ids: files.map((item) => item.id),
                type: dataType,
              }),
            },
          )
        ).ok
      ) {
        setErrorMessage(i18n._(messageFWsBTs));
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
      setErrorMessage(i18n._(messageFWsBTs));
      console.error(error);
    } finally {
      setIsBusy(false);
      setSelectedFiles({});
      setState(null);
    }
  };
  const handleScheduleSync2 = async () => {
    setIsBusy(true);
    setErrorMessage(null);
    setIsDeleting(true);
    try {
      if (
        !(
          await fetch(
            getApiOrigin(serverHostConfig?.orgURL) +
              "/api/cloud/storage/delete",
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
              },
              method: "POST",
              body: JSON.stringify({
                isDeleteAll: true,
                type: dataType,
              }),
            },
          )
        ).ok
      ) {
        setErrorMessage(i18n._(messageFWsBTs));
        return;
      }
      scheduleSync();
      setCount(0);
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
      setErrorMessage(i18n._(messageFWsBTs));
      console.error(error);
    } finally {
      setIsBusy(false);
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setSelectedFiles({});
    }
  };
  const handleScheduleSync3 = async (files) => {
    setIsBusy(true);
    setErrorMessage(null);
    try {
      if (
        !(
          await fetch(
            getApiOrigin(serverHostConfig?.orgURL) +
              "/api/cloud/storage/restore",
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
        setErrorMessage(i18n._(messageFWsBTs));
        return;
      }
      scheduleSync();
      const result = await loadFiles({
        selectedType: dataType,
        selectedDeletedType,
      });
      if (!result.items?.length && count > 0) {
        setCount(count - 1);
        await loadFiles({
          page: count - 1,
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
      setErrorMessage(i18n._(messageFWsBTs));
      console.error(error);
    } finally {
      setIsBusy(false);
      setSelectedFiles({});
    }
  };
  const handleScheduleSync4 = async (files) => {
    setIsBusy(true);
    setErrorMessage(null);
    try {
      if (
        !(
          await fetch(
            getApiOrigin(serverHostConfig?.orgURL) +
              "/api/cloud/storage/permanent-delete",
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
        setErrorMessage(i18n._(messageFWsBTs));
        return;
      }
      scheduleSync();
      const result = await loadFiles({
        selectedType: dataType,
        selectedDeletedType,
      });
      if (!result.items?.length && count > 0) {
        setCount(count - 1);
        await loadFiles({
          page: count - 1,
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
      setErrorMessage(i18n._(messageFWsBTs));
      console.error(error);
    } finally {
      setIsBusy(false);
      setSelectedFiles({});
      setId(null);
    }
  };
  function loadFiles(options = {}) {
    return fetchFiles({
      page: options.page ?? count,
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
  }) => {
    try {
      setErrorMessage(null);
      const response = await fetch(
        getApiOrigin(serverHostConfig?.orgURL) + "/api/cloud/storage",
        {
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
            deletedType:
              selectedType === resourceTypes.RECENTLY_DELETED
                ? selectedDeletedType
                : null,
          }),
        },
      );
      if (!response.ok) throw Error("Error on getting storage data");
      const data = await response.json();
      setItems(data.items);
      setTotalCount(data.count);
      setTotalSize(data.totalSize);
      if (selectedType === resourceTypes.RECENTLY_DELETED) {
        (({ deletedType, files, totalResult, totalSize, page, sort }) => {
          ref.current[deletedType] = {
            files,
            totalResult,
            totalSize,
            page,
            sort,
          };
        })({
          deletedType: selectedDeletedType,
          files: data.items,
          totalResult: data.count,
          totalSize: data.totalSize,
          page,
          sort,
        });
      }
      return data;
    } catch (error) {
      setErrorMessage(i18n._(messageFWsBTs));
      console.error("Error on getting storage data", error);
    } finally {
      setSelectedFiles({});
    }
  };
  const changeDeletedType = async (selectedDeletedType2) => {
    if (selectedDeletedType2 === selectedDeletedType) return;
    setSelectedDeletedType(selectedDeletedType2);
    setSelectedFiles({});
    const cachedPage = ref.current[selectedDeletedType2];
    if (cachedPage) {
      setItems(cachedPage.files);
      setTotalCount(cachedPage.totalResult);
      setTotalSize(cachedPage.totalSize);
      setCount(cachedPage.page);
      setSort(cachedPage.sort);
      return;
    }
    setCount(0);
    setSort({
      sortBy: "deletedAt",
      order: "desc",
    });
    setItems([]);
    setTotalCount(0);
    setTotalSize(0);
    setIsDisabled(true);
    await loadFiles({
      page: 0,
      sort: {
        sortBy: "deletedAt",
        order: "desc",
      },
      selectedDeletedType: selectedDeletedType2,
    });
    setIsDisabled(false);
  };
  const length = Object.values(selectedFiles).filter(Boolean).length;
  const matches2 = items.length > 0 && length === items.length && !matches;
  useEffect(() => {
    if (!matches2 && isDeleteDialogOpen) {
      setIsDeleteDialogOpen(false);
    }
  }, [matches2, isDeleteDialogOpen]);
  useEffect(() => {
    if (!isDeleteDialogOpen) {
      setConfirmText("");
    }
  }, [isDeleteDialogOpen]);
  const amount = Math.ceil(totalCount / 50) - 1;
  return (
    <ContainerBox layout="column" gapY="4" className="min-h-[450px]">
      <Column gapY="4">
        <BackButton
          data-element-id="cloud-files-back-button"
          onClick={() => {
            onBackButtonClicked();
          }}
        >
          <Trans id="h4ON-K" /* Back to Cloud Sync & Backup */ />
        </BackButton>
        <Heading level={3} scale="xl" weight="bold">
          {i18n._(DATA_TYPE_LABEL_MESSAGES[dataType])}
        </Heading>
      </Column>
      {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
      {isDeleteDialogOpen ? (
        <div
          className={joinClassNames(
            isBusy || isDeleting ? "opacity-70" : "",
            "border border-yellow-400 dark:border-yellow-400/60 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl",
          )}
        >
          <Row align="start" gap="3">
            <WarningTriangleIcon
              className="h-5 w-5 text-yellow-500 shrink-0"
              aria-hidden="true"
            />
            <YellowNoticeColumn>
              <p>
                <Trans
                  id="GVmPdt"
                  /* Are you sure you want to delete all {0}? This will delete every item of this type from clo... */ values={{
                    0: i18n._(RESOURCE_TYPE_LABEL_MESSAGES[dataType]),
                  }}
                />
              </p>
              <Stack space="1">
                <p>
                  <Trans
                    id="hUL_8-"
                    /* To confirm, type <0>"{deleteAllConfirmPhrase}"</0> in the box below: */ values={{
                      deleteAllConfirmPhrase: text,
                    }}
                    components={{
                      0: <b />,
                    }}
                  />
                </p>
                <input
                  data-element-id="cloud-files-delete-all-confirm-input"
                  type="text"
                  className="sm:text-sm text-base border border-slate-300 dark:border-white/30 py-2.5 disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 px-3 grow sm:min-w-[300px] h-full rounded-lg"
                  value={confirmText}
                  onChange={(event) => setConfirmText(event.target.value)}
                  disabled={isBusy || isDeleting}
                />
              </Stack>
              <Row gap="2">
                <Button
                  data-element-id="cloud-files-delete-all-confirm-button"
                  type="button"
                  rounded="lg"
                  weight="medium"
                  layout="inlineCenter"
                  transition="colors"
                  scale="sm"
                  padding="cozy"
                  align="center"
                  wrap="nowrap"
                  position="relative"
                  overflowHidden
                  outlineOffset
                  className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 bg-red-600 text-white focus-visible:outline-red-600"
                  onClick={() => handleScheduleSync2()}
                  disabled={
                    isBusy ||
                    isDeleting ||
                    confirmText.trim().toLowerCase() !== text
                  }
                >
                  <span
                    className={joinClassNames(isDeleting ? "opacity-0" : "")}
                  >
                    <Trans id="XHovrD" /* Yes, Delete all */ />
                  </span>
                  {isDeleting ? (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <LoadingSpinner />
                    </div>
                  ) : null}
                </Button>
                <Button
                  data-element-id="cloud-files-delete-all-cancel-button"
                  type="button"
                  rounded="lg"
                  weight="medium"
                  layout="inlineCenter"
                  transition="colors"
                  scale="sm"
                  padding="cozy"
                  align="center"
                  wrap="nowrap"
                  position="relative"
                  overflowHidden
                  outlineOffset
                  className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 dark:bg-white dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75 active:bg-slate-900/75 bg-slate-900 text-white focus-visible:outline-slate-900"
                  onClick={() => {
                    setIsDeleteDialogOpen(false);
                    setConfirmText("");
                  }}
                  disabled={isBusy || isDeleting}
                >
                  <Trans id="dEgA5A" /* Cancel */ />
                </Button>
              </Row>
            </YellowNoticeColumn>
          </Row>
        </div>
      ) : null}
      {matches ? (
        <Row
          className="flex-row"
          gap="2"
          overflow="xAuto"
          scrollbar
          pb="2"
          align="none"
        >
          {[
            {
              label: <Trans id="8Q-lLG" /* Chats */ />,
              value: "chat",
            },
            {
              label: <Trans id="uHkL3b" /* AI Agents */ />,
              value: "agent",
            },
            {
              label: <Trans id="Qmr3jO" /* Prompts */ />,
              value: "prompt",
            },
            {
              label: <Trans id="ohUJJM" /* Plugins */ />,
              value: "plugin",
            },
            {
              label: <Trans id="HSh8u_" /* Folders */ />,
              value: "folder",
            },
          ].map((item) => (
            <Row
              data-element-id="cloud-files-type-tab"
              data-element-key={item.value}
              position="relative"
              rounded="xl"
              shrinkNone
              className={joinClassNames(
                "transition-all",
                selectedDeletedType === item.value
                  ? "bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white"
                  : "hover:bg-slate-900/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
              )}
              key={item.value}
            >
              <IconButton
                data-element-id="cloud-files-type-button"
                onClick={() => changeDeletedType(item.value)}
                grow
                layout="row"
                gap="2"
                wrap="nowrap"
                className="outline-none"
                scale="sm"
                weight="medium"
                extraClassName="disabled:pointer-events-none"
                disabled={isDisabled}
              >
                {item.label}
              </IconButton>
            </Row>
          ))}
        </Row>
      ) : null}
      {totalCount > 0 && !isDisabled ? (
        <Stack layout="column" gapY="4">
          <CloudFilesClearSelectionButton
            matches={matches}
            length={length}
            count={totalSize}
            syncStats={syncStats}
            x={numberFormat}
            totalCount={totalCount}
            updateSelectedFiles={updateSelectedFiles}
            handleScheduleSync={handleScheduleSync4}
            files={items}
            selectedFiles={selectedFiles}
            isBusy={isBusy}
            id={id}
            y={pendingFileID}
            handleScheduleSync2={handleScheduleSync3}
            handleScheduleSync3={handleScheduleSync}
            p={state}
            matches2={matches2}
            isDeleting={isDeleting}
            setFlag={setIsDeleteDialogOpen}
          />
          {dataType === resourceTypes.BLOB ? (
            <Row
              fullWidth
              className="text-slate-700 dark:text-slate-300"
              padding="3"
              extraClassName="bg-slate-100 dark:bg-slate-800"
              rounded="lg"
              gap="2"
              textSize="xs"
              align="none"
            >
              <InfoCircleIcon className="w-5 h-5 flex-shrink-0 text-slate-500" />
              <span>
                <Trans
                  id="n4yjgM" /* These files may be used in your chats, projects, or agents. Deleting a file here will not... */
                />
              </span>
            </Row>
          ) : null}
          <CloudFilesSelectAllCheckbox
            isBusy={isBusy}
            length={length}
            files={items}
            updateSelectedFiles={updateSelectedFiles}
            dataType={dataType}
            changeSort={changeSort}
            sort={sort}
            matches={matches}
            selectedFiles={selectedFiles}
            updateSelectedFiles2={updateSelectedFiles2}
            id={id}
            setState={setId}
            handleScheduleSync={handleScheduleSync4}
            y={pendingFileID}
            setPendingFileID={setPendingFileID}
            handleScheduleSync2={handleScheduleSync3}
            p={state}
            setState2={setState}
            handleScheduleSync3={handleScheduleSync}
            count={count}
            totalCount={totalCount}
            changePage={changePage}
            amount={amount}
          />
        </Stack>
      ) : isDisabled || errorMessage ? (
        errorMessage ? null : (
          <Stack pt="8" pb="8" layout="row" align="center" justify="center">
            <LoadingSpinner />
          </Stack>
        )
      ) : (
        <Stack
          pb="8"
          pt="8"
          textAlign="center"
          className="text-slate-600 dark:text-slate-400"
        >
          <Trans id="Ev2r9A" /* No results */ />
        </Stack>
      )}
    </ContainerBox>
  );
}
