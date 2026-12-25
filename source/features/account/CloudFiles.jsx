import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { CloudFilesClearSelectionButton } from "./CloudFilesClearSelectionButton.jsx";
import { CloudFilesSelectAllCheckbox } from "./CloudFilesSelectAllCheckbox.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { defaultCloudFilesSection } from "./accountHelpers.js";
import {
  DATA_TYPE_LABELS,
  resourceTypes,
  DATA_TYPE_LABEL_MESSAGES,
  RESOURCE_TYPE_LABEL_MESSAGES,
} from "../backup/dataTypes.js";
import { getApiOrigin } from "../../services/api/appUrls.js";
import { useServerHostConfig } from "../../application/ServerHostConfigContext.jsx";
import { useSession } from "../../services/sync/Session.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { YellowNoticeColumn } from "../../shared/ui/common/YellowNoticeColumn.jsx";
import { BackButton } from "../../shared/ui/blocks/BackButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import { AnimatedTabTrack } from "../../shared/ui/layout/AnimatedTabTrack.jsx";
import { CenteredLoadingArea } from "../../shared/ui/layout/CenteredLoadingArea.jsx";
import { ConfirmCancelButton } from "../../shared/ui/buttons/ConfirmCancelButton.jsx";
import { ConfirmInputField } from "../../shared/ui/fields/ConfirmInputField.jsx";
import { ConfirmWarningIcon } from "../../shared/ui/icons/ConfirmWarningIcon.jsx";
import { DestructiveConfirmButton } from "../../shared/ui/buttons/DestructiveConfirmButton.jsx";
import { WarningConfirmCard } from "../../shared/ui/layout/WarningConfirmCard.jsx";
import {
  ChatsRow,
  CloudFilesTypeButton,
  InfoCircleIconRow,
  NoResultsSection,
} from "./CloudFilesElements.jsx";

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
  const [deletingFileID, setDeletingFileID] = useState(null);
  const [id, setId] = useState(null);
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
  const [selectedDeletedType, setSelectedDeletedType] = useState(
    defaultCloudFilesSection,
  );
  const ref = useRef({});
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const deleteAllConfirmPhrase = `delete all ${DATA_TYPE_LABELS[dataType]?.toLowerCase()}`;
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
      setId(null);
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
      const json = await response.json();
      setCloudFiles(json.items);
      setTotalCount(json.count);
      setTotalSize(json.totalSize);
      if (selectedType === resourceTypes.RECENTLY_DELETED) {
        const rememberLoadedPage = ({
          deletedType,
          files,
          totalResult,
          totalSize,
          page,
          sort,
        }) => {
          ref.current[deletedType] = {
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
  const changeDeletedType = async (selectedDeletedType2) => {
    if (selectedDeletedType2 === selectedDeletedType) return;
    setSelectedDeletedType(selectedDeletedType2);
    setSelectedFiles({});
    const cachedPage = ref.current[selectedDeletedType2];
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
  const isDeletingEveryFile =
    cloudFiles.length > 0 && length === cloudFiles.length && !matches;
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
        <WarningConfirmCard
          opacity={isBusy || isDeleting ? "muted" : undefined}
        >
          <Row align="start" gap="3">
            <ConfirmWarningIcon aria-hidden="true" />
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
                      deleteAllConfirmPhrase,
                    }}
                    components={{
                      0: <b />,
                    }}
                  />
                </p>
                <ConfirmInputField
                  data-element-id="cloud-files-delete-all-confirm-input"
                  type="text"
                  value={confirmText}
                  onChange={(event) => setConfirmText(event.target.value)}
                  disabled={isBusy || isDeleting}
                />
              </Stack>
              <Row gap="2">
                <DestructiveConfirmButton
                  data-element-id="cloud-files-delete-all-confirm-button"
                  type="button"
                  onClick={() => handleScheduleSync2()}
                  disabled={
                    isBusy ||
                    isDeleting ||
                    confirmText.trim().toLowerCase() !== deleteAllConfirmPhrase
                  }
                >
                  <span
                    className={joinClassNames(isDeleting ? "opacity-0" : "")}
                  >
                    <Trans id="XHovrD" /* Yes, Delete all */ />
                  </span>
                  {isDeleting ? (
                    <Box edges="center" position="absolute">
                      <LoadingSpinner />
                    </Box>
                  ) : null}
                </DestructiveConfirmButton>
                <ConfirmCancelButton
                  data-element-id="cloud-files-delete-all-cancel-button"
                  type="button"
                  onClick={() => {
                    setIsDeleteDialogOpen(false);
                    setConfirmText("");
                  }}
                  disabled={isBusy || isDeleting}
                >
                  <Trans id="dEgA5A" /* Cancel */ />
                </ConfirmCancelButton>
              </Row>
            </YellowNoticeColumn>
          </Row>
        </WarningConfirmCard>
      ) : null}
      {matches ? (
        <ChatsRow>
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
            <AnimatedTabTrack
              data-element-id="cloud-files-type-tab"
              data-element-key={item.value}
              tone={selectedDeletedType === item.value ? "strong" : "label"}
              fill={
                selectedDeletedType === item.value ? "slateGlass" : undefined
              }
              highlight={
                selectedDeletedType === item.value ? undefined : "glassSoft"
              }
              key={item.value}
            >
              <CloudFilesTypeButton
                data-element-id="cloud-files-type-button"
                onClick={() => changeDeletedType(item.value)}
                disabled={isDisabled}
              >
                {item.label}
              </CloudFilesTypeButton>
            </AnimatedTabTrack>
          ))}
        </ChatsRow>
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
            files={cloudFiles}
            selectedFiles={selectedFiles}
            isBusy={isBusy}
            id={id}
            y={pendingFileID}
            deleteCloudFiles={deleteCloudFiles}
            handleScheduleSync3={handleScheduleSync}
            p={deletingFileID}
            isDeletingEveryFile={isDeletingEveryFile}
            isDeleting={isDeleting}
            setIsDeleteDialogOpen={setIsDeleteDialogOpen}
          />
          {dataType === resourceTypes.BLOB ? (
            <InfoCircleIconRow>
              <InfoCircleIcon className="w-5 h-5 flex-shrink-0 text-slate-500" />
              <span>
                <Trans
                  id="n4yjgM" /* These files may be used in your chats, projects, or agents. Deleting a file here will not... */
                />
              </span>
            </InfoCircleIconRow>
          ) : null}
          <CloudFilesSelectAllCheckbox
            isBusy={isBusy}
            length={length}
            files={cloudFiles}
            updateSelectedFiles={updateSelectedFiles}
            dataType={dataType}
            changeSort={changeSort}
            sort={sort}
            matches={matches}
            selectedFiles={selectedFiles}
            toggleSelectedFile={toggleSelectedFile}
            id={id}
            setState={setId}
            handleScheduleSync={handleScheduleSync4}
            y={pendingFileID}
            setPendingFileID={setPendingFileID}
            deleteCloudFiles={deleteCloudFiles}
            p={deletingFileID}
            setDeletingFileID={setDeletingFileID}
            handleScheduleSync3={handleScheduleSync}
            count={pageIndex}
            totalCount={totalCount}
            changePage={changePage}
            amount={amount}
          />
        </Stack>
      ) : isDisabled || errorMessage ? (
        errorMessage ? null : (
          <CenteredLoadingArea>
            <LoadingSpinner />
          </CenteredLoadingArea>
        )
      ) : (
        <NoResultsSection>
          <Trans id="Ev2r9A" /* No results */ />
        </NoResultsSection>
      )}
    </ContainerBox>
  );
}
