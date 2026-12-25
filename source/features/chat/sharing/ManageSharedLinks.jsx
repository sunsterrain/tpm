import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";
import { SmallCloseIcon } from "../../../shared/icons/ReactIconsFiveGlyphPack.js";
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
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { RelativePaddedHeaderCell } from "../../../shared/ui/common/RelativePaddedHeaderCell.jsx";
import { RelativeHeaderCell } from "../../../shared/ui/common/RelativeHeaderCell.jsx";
import { RelativePaddedCell } from "../../../shared/ui/common/RelativePaddedCell.jsx";
import { NarrowTableCell } from "../../../shared/ui/common/NarrowTableCell.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { CenteredErrorNote } from "../../../shared/ui/layout/CenteredErrorNote.jsx";
import { CenteredLoadingArea } from "../../../shared/ui/layout/CenteredLoadingArea.jsx";
import { GrayTableCell } from "../../../shared/ui/common/GrayTableCell.jsx";
import { LoadingOverlay } from "../../../shared/ui/layout/LoadingOverlay.jsx";
import { SharedLinksHeaderCell } from "../../../shared/ui/common/SharedLinksHeaderCell.jsx";
import { TableRowCheckbox } from "../../../shared/ui/fields/TableRowCheckbox.jsx";
import {
  ManageSharedLinksClearSelectionButton,
  ManageSharedLinksItemOpenLink,
  ManageSharedLinksTypeTab,
  SelectedLinksRow,
  SharedLinksLoadingOverlay,
  SharedLinksTable,
  SharedLinksTabs,
  SharedLinksToolbar,
} from "./ManageSharedLinksElements.jsx";

export function ManageSharedLinks({ open, setOpen, initialType }) {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isDisabled, setIsDisabled] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [linksByType, setLinksByType] = useState({
    [shareTypes.CHAT]: [],
    [shareTypes.PLUGIN]: [],
    [shareTypes.CHARACTER]: [],
    [shareTypes.ARTIFACT]: [],
  });
  const [id, setId] = useState(null);
  const [selectedIDs, setSelectedIDs] = useState({});
  const [sort, setSort] = useState({
    sortBy: "createdAt",
    order: "desc",
  });
  const [character, setCharacter] = useState(initialType || shareTypes.CHAT);
  useEffect(() => {
    const loadSharedLinks = async () => {
      try {
        setIsDisabled(true);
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
        setIsDisabled(false);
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
      setId(null);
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
  const updateRecord2 = (id) => {
    setSelectedIDs({
      ...selectedIDs,
      [id]: !selectedIDs[id],
    });
  };
  const _ = async ({ ids, isDeleteAll }) => {
    setIsBusy(true);
    setErrorMessage(null);
    try {
      const response = await fetch(
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
          "/api/shared-links",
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
      max={true}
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
                disabled={isDisabled}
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
          <SplitRow>
            <Row position="relative">
              <Row
                position="absolute"
                fullHeight
                edges="topStart"
                className={length > 0 ? "opacity-0 -z-10" : ""}
              >
                <Row spaceX="1">
                  <Text weight="semibold">
                    <Trans id="Dil_yn" /* Total: */ />
                  </Text>{" "}
                  {isDisabled ? (
                    <LoadingSpinner />
                  ) : (
                    <span>{items.length}</span>
                  )}
                </Row>
              </Row>
              <SelectedLinksRow
                className={joinClassNames(
                  "dark:bg-zinc-700",
                  length > 0 ? "opacity-1" : "opacity-0 pointer-events-none",
                )}
              >
                <ManageSharedLinksClearSelectionButton
                  data-element-id="manage-shared-links-clear-selection-button"
                  onClick={() => updateRecord(false)}
                >
                  <SmallCloseIcon className="text-gray-500 dark:text-zinc-100 w-6 h-6" />
                </ManageSharedLinksClearSelectionButton>
                <Paragraph tone="captionGray" className="dark:text-zinc-100">
                  <Trans
                    id="7HsnfO"
                    /* <0>{totalSelected}</0> selected */ values={{
                      totalSelected: length,
                    }}
                    components={{
                      0: <b />,
                    }}
                  />
                  :
                </Paragraph>
                {isBusy && !id ? (
                  <Stack mx="4" tone="captionGray" weight="semibold">
                    <LoadingSpinner />
                  </Stack>
                ) : (
                  <ConfirmationButton
                    data-element-id="manage-shared-links-delete-selected-button"
                    variant="linkStrong"
                    tone="error"
                    className="mx-2"
                    onConfirmed={() => {
                      _({
                        ids: Object.keys(selectedIDs).filter(
                          (item) => selectedIDs[item],
                        ),
                      });
                    }}
                  >
                    <Trans id="cnGeoo" /* Delete */ />
                  </ConfirmationButton>
                )}
              </SelectedLinksRow>
            </Row>
            <SplitRow>
              <ConfirmationButton
                data-element-id="manage-shared-links-delete-all-button"
                variant="linkStrong"
                tone="error"
                className="mx-2"
                onConfirmed={() => {
                  _({
                    isDeleteAll: true,
                  });
                }}
              >
                <Trans id="KZN4Lc" /* Delete All */ />
              </ConfirmationButton>
            </SplitRow>
          </SplitRow>
          <Stack overflow="auto" mt="3">
            <SharedLinksTable>
              <thead>
                <tr>
                  <RelativePaddedHeaderCell scope="col">
                    <TableRowCheckbox
                      data-element-id="manage-shared-links-select-all-checkbox"
                      type="checkbox"
                      checked={length === items.length}
                      onChange={(event) => {
                        updateRecord(event.target.checked);
                      }}
                    />
                  </RelativePaddedHeaderCell>
                  <SharedLinksHeaderCell scope="col" className="py-3.5">
                    <button
                      data-element-id="manage-shared-links-sort-title-button"
                      type="button"
                      className="group inline-flex"
                      onClick={() => toggleSort("title")}
                    >
                      <Trans id="MHrjPM" /* Title */ />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          sort.sortBy === "title" && sort.order
                            ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
                            : "invisible text-gray-500 group-hover:visible",
                          sort.order === "asc" ? "-scale-y-100" : "",
                        )}
                      >
                        <ChevronDownIcon
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </SharedLinksHeaderCell>
                  <SharedLinksHeaderCell
                    scope="col"
                    className="py-3.5 w-[182px]"
                  >
                    <button
                      data-element-id="manage-shared-links-sort-created-button"
                      type="button"
                      className="group inline-flex"
                      onClick={() => toggleSort("createdAt")}
                    >
                      <Trans id="4DIWvs" /* Shared At */ />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          sort.sortBy === "createdAt" && sort.order
                            ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
                            : "invisible text-gray-500 group-hover:visible",
                          sort.order === "asc" ? "-scale-y-100" : "",
                        )}
                      >
                        <ChevronDownIcon
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </SharedLinksHeaderCell>
                  <RelativeHeaderCell scope="col" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {items.map((item) => (
                  <tr
                    data-element-id="manage-shared-links-item"
                    data-element-key={item.id}
                    className={joinClassNames(
                      "cursor-pointer",
                      selectedIDs[item.id]
                        ? "bg-blue-50 dark:bg-gray-900"
                        : "hover:bg-gray-50 dark:hover:bg-zinc-900",
                    )}
                    onClick={() => updateRecord2(item.id)}
                    key={item.id}
                  >
                    <RelativePaddedCell>
                      <TableRowCheckbox
                        data-element-id="manage-shared-links-item-checkbox"
                        type="checkbox"
                        checked={selectedIDs[item.id]}
                        onChange={(event) => {
                          event.stopPropagation();
                          updateRecord2(item.id);
                        }}
                      />
                    </RelativePaddedCell>
                    <GrayTableCell>
                      <Paragraph tone="grayStrong" weight="medium">
                        {item.title}
                      </Paragraph>
                    </GrayTableCell>
                    <GrayTableCell nowrap>
                      {new Date(item.createdAt).toLocaleString()}
                    </GrayTableCell>
                    <NarrowTableCell>
                      <Row justify="end" spaceX="4">
                        <div>
                          <ManageSharedLinksItemOpenLink
                            data-element-id="manage-shared-links-item-open-link"
                            href={
                              character === shareTypes.CHAT
                                ? `/share/${item.id}`
                                : character === shareTypes.CHARACTER
                                  ? `/characters/${item.id}`
                                  : character === shareTypes.ARTIFACT
                                    ? `/artifacts/${item.id}`
                                    : `/plugins/${item.id}`
                            }
                            target="_blank"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <Trans id="LuXP9q" /* Access */ />
                          </ManageSharedLinksItemOpenLink>
                        </div>
                        <Stack position="relative">
                          {id === item.id && (
                            <LoadingOverlay>
                              <LoadingSpinner />
                            </LoadingOverlay>
                          )}
                          <ConfirmationButton
                            data-element-id="manage-shared-links-item-delete-button"
                            variant="linkStrong"
                            tone="error"
                            opacity={id === item.id ? "none" : undefined}
                            className="min-w-[44px]"
                            onConfirmed={async () => {
                              setId(item.id);
                              await _({
                                ids: [item.id],
                              });
                              setId(null);
                            }}
                          >
                            <Trans id="cnGeoo" /* Delete */ />
                          </ConfirmationButton>
                        </Stack>
                      </Row>
                    </NarrowTableCell>
                  </tr>
                ))}
              </tbody>
            </SharedLinksTable>
          </Stack>
        </div>
      ) : isDisabled || errorMessage ? (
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
