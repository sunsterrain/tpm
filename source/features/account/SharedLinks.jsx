import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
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
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { TrailingMutedText } from "../../shared/ui/common/TrailingMutedText.jsx";
import { DividedTable } from "../../shared/ui/common/DividedTable.jsx";
import { RelativePaddedHeaderCell } from "../../shared/ui/common/RelativePaddedHeaderCell.jsx";
import { SemiboldHeaderCell } from "../../shared/ui/common/SemiboldHeaderCell.jsx";
import { RelativeHeaderCell } from "../../shared/ui/common/RelativeHeaderCell.jsx";
import { DividedTableBody } from "../../shared/ui/common/DividedTableBody.jsx";
import { RelativePaddedCell } from "../../shared/ui/common/RelativePaddedCell.jsx";
import { MutedTableCell } from "../../shared/ui/common/MutedTableCell.jsx";
import { NarrowTableCell } from "../../shared/ui/common/NarrowTableCell.jsx";
import { BackButton } from "../../shared/ui/blocks/BackButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { CenteredErrorNote } from "../../shared/ui/layout/CenteredErrorNote.jsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.jsx";
import { ChipIconButton } from "../../shared/ui/buttons/ChipIconButton.jsx";
import { CompactCloseIcon } from "../../shared/ui/icons/CompactCloseIcon.jsx";
import { GrayTableCell } from "../../shared/ui/common/GrayTableCell.jsx";
import { HeaderSortIndicator } from "../../shared/ui/common/HeaderSortIndicator.jsx";
import { LoadingOverlay } from "../../shared/ui/layout/LoadingOverlay.jsx";
import { SmallTrashIcon } from "../../shared/ui/icons/SmallTrashIcon.jsx";
import { UnderlinedTabButton } from "../../shared/ui/buttons/UnderlinedTabButton.jsx";
import {
  SharedLinksItemOpenLinkText,
  SharedLinksTypeList,
} from "./SharedLinksElements.jsx";

export function SharedLinks({ onBackButtonClicked }) {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isDisabled, setIsDisabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [itemsByType, setItemsByType] = useState({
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
        setIsDisabled(true);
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
        setIsDisabled(false);
      }
    })();
    return () => {
      setSelectedIDs({});
      setSort({
        sortBy: "sharedAt",
        order: "desc",
      });
      setId(null);
    };
  }, [chat, chatRuntimeContext.serverHostConfig, i18n]);
  const updateRecord = (checked = true) => {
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
  const updateRecord2 = (id) => {
    setSelectedIDs({
      ...selectedIDs,
      [id]: !selectedIDs[id],
    });
  };
  const _ = async ({ ids, isDeleteAll }) => {
    setIsLoading(true);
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
              disabled={isDisabled}
            >
              <Text scale="sm" weight="semibold">
                {item.label}
              </Text>
            </UnderlinedTabButton>
          </Row>
        ))}
      </SharedLinksTypeList>
      {errorMessage ? (
        <CenteredErrorNote>{errorMessage}</CenteredErrorNote>
      ) : null}
      {sortedItems.length > 0 ? (
        <Stack
          layout="column"
          gapY="4"
          opacity={isLoading ? "muted" : undefined}
        >
          <SplitRow
            gap="4"
            rounded="xl"
            fill="mist"
            px={length > 0 ? "4" : undefined}
            py={length > 0 ? "2" : undefined}
            padding={length > 0 ? undefined : "4"}
          >
            <Row gap="1" tone="bodyLight">
              <Text weight="semibold">
                <Trans id="Dil_yn" /* Total: */ />
              </Text>{" "}
              {isDisabled ? (
                <LoadingSpinner />
              ) : (
                <span>
                  <Trans
                    id="_u-62Z"
                    /* {sortedLinksCount} items */ values={{
                      sortedLinksCount,
                    }}
                  />
                </span>
              )}
            </Row>
            {length > 0 ? (
              <Row gap="3">
                <Row gap="2" tone="bodyLight">
                  <ChipIconButton
                    data-element-id="shared-links-clear-selection-button"
                    onClick={() => updateRecord(false)}
                  >
                    <CompactCloseIcon />
                  </ChipIconButton>
                  <span>
                    {length} <Trans id="-6YAwo" /* selected */ />
                  </span>
                </Row>
                <ConfirmationButton
                  data-element-id="shared-links-delete-selected-button"
                  variant="red"
                  greyWhenDisabled="light"
                  layout="inlineCenter"
                  padding="cozy"
                  rounded="lg"
                  weight="medium"
                  gap="1.5"
                  transition="colors"
                  scale="sm"
                  align="center"
                  wrap="nowrap"
                  position="relative"
                  overflowHidden
                  outlineOffset
                  onConfirmed={() => {
                    _({
                      isDeleteAll: true,
                    });
                  }}
                  disabled={length === 0 || isLoading}
                  confirmText={() => (
                    <Text
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "GdhD7H" /* Click again to confirm */,
                      })}
                      tone="white"
                      weight="medium"
                      px="2.5"
                    >
                      <Trans id="Aqw8Kb" /* Sure? */ />
                    </Text>
                  )}
                >
                  {isLoading && !id ? (
                    <TrailingMutedText>
                      <LoadingSpinner />
                    </TrailingMutedText>
                  ) : (
                    <SmallTrashIcon />
                  )}
                  <Trans id="cnGeoo" /* Delete */ />
                </ConfirmationButton>
              </Row>
            ) : null}
          </SplitRow>
          <Stack overflow="auto">
            <DividedTable data-element-id="shared-links-list">
              <thead>
                <tr>
                  <RelativePaddedHeaderCell scope="col">
                    <CheckboxField
                      data-element-id="shared-links-select-all-checkbox"
                      type="checkbox"
                      centered
                      checked={length === sortedItems.length}
                      onChange={(event) => {
                        updateRecord(event.target.checked);
                      }}
                    />
                  </RelativePaddedHeaderCell>
                  <SemiboldHeaderCell scope="col">
                    <Button
                      data-element-id="shared-links-sort-title-button"
                      type="button"
                      layout="inlineRow"
                      gap="2"
                      onClick={() => changeSort("title")}
                    >
                      <Trans id="MHrjPM" /* Title */ />
                      <HeaderSortIndicator
                        active={sort.sortBy === "title" && sort.order}
                        inactiveClassName="invisible"
                        ascending={sort.order === "asc"}
                      />
                    </Button>
                  </SemiboldHeaderCell>
                  <SemiboldHeaderCell scope="col">
                    <Button
                      data-element-id="shared-links-sort-date-button"
                      type="button"
                      layout="inlineRow"
                      gap="2"
                      onClick={() => changeSort("createdAt")}
                    >
                      <Trans id="4DIWvs" /* Shared At */ />
                      <HeaderSortIndicator
                        active={sort.sortBy === "createdAt" && sort.order}
                        inactiveClassName="invisible text-gray-500"
                        ascending={sort.order === "asc"}
                      />
                    </Button>
                  </SemiboldHeaderCell>
                  <RelativeHeaderCell scope="col" />
                </tr>
              </thead>
              <DividedTableBody>
                {sortedItems.map((item) => (
                  <tr
                    data-element-id="shared-links-item"
                    data-element-key={item.id}
                    className={joinClassNames(
                      "transition-all cursor-pointer",
                      selectedIDs[item.id]
                        ? "bg-slate-900/10 dark:bg-white/10"
                        : "hover:bg-slate-900/5 dark:hover:bg-white/5",
                    )}
                    onClick={() => updateRecord2(item.id)}
                    key={item.id}
                  >
                    <RelativePaddedCell>
                      <CheckboxField
                        data-element-id="shared-links-item-checkbox"
                        type="checkbox"
                        centered
                        checked={selectedIDs[item.id]}
                        onChange={(event) => {
                          event.stopPropagation();
                          updateRecord2(item.id);
                        }}
                      />
                    </RelativePaddedCell>
                    <GrayTableCell>
                      <Paragraph scale="sm" tone="strong">
                        {item.title}
                      </Paragraph>
                    </GrayTableCell>
                    <MutedTableCell>
                      {new Date(item.createdAt).toLocaleString()}
                    </MutedTableCell>
                    <NarrowTableCell>
                      <Row justify="end" spaceX="4">
                        <div>
                          <SharedLinksItemOpenLinkText
                            data-element-id="shared-links-item-open-link"
                            href={
                              chat === shareTypes.CHAT
                                ? `/share/${item.id}`
                                : chat === shareTypes.CHARACTER
                                  ? `/characters/${item.id}`
                                  : chat === shareTypes.ARTIFACT
                                    ? `/artifacts/${item.id}`
                                    : `/plugins/${item.id}`
                            }
                            target="_blank"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <Trans id="LuXP9q" /* Access */ />
                          </SharedLinksItemOpenLinkText>
                        </div>
                        <Stack position="relative">
                          {id === item.id && (
                            <LoadingOverlay>
                              <LoadingSpinner />
                            </LoadingOverlay>
                          )}
                          <ConfirmationButton
                            data-element-id="shared-links-item-delete-button"
                            variant="linkStrong"
                            tone="danger"
                            opacity={id === item.id ? "none" : undefined}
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
              </DividedTableBody>
            </DividedTable>
          </Stack>
        </Stack>
      ) : isDisabled || errorMessage ? (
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
