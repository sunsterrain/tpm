import "../icons/ChevronDownIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { messageFWsBTs6 } from "../Account.jsx";
import { shareTypes, getApiOrigin } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { TrailingMutedText } from "../components/common/TrailingMutedText.jsx";
import { DividedTable } from "../components/common/DividedTable.jsx";
import { RelativePaddedHeaderCell } from "../components/common/RelativePaddedHeaderCell.jsx";
import { SemiboldHeaderCell } from "../components/common/SemiboldHeaderCell.jsx";
import { RelativeHeaderCell } from "../components/common/RelativeHeaderCell.jsx";
import { DividedTableBody } from "../components/common/DividedTableBody.jsx";
import { RelativePaddedCell } from "../components/common/RelativePaddedCell.jsx";
import { MutedTableCell } from "../components/common/MutedTableCell.jsx";
import { NarrowTableCell } from "../components/common/NarrowTableCell.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { SortIndicator } from "../components/common/SortIndicator.jsx";
import { BackButton } from "../components/blocks/BackButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Field } from "../components/ui/Field.jsx";
import { List } from "../components/ui/List.jsx";
import { TableCell } from "../components/ui/TableCell.jsx";
export function SharedLinks({ onBackButtonClicked }) {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isDisabled, setIsDisabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [state, setState] = useState(null);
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
        setState(null);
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
        const data = await response.json();
        setItemsByType((previousRecord) => ({
          ...previousRecord,
          [chat]: data,
        }));
      } catch (error) {
        setState(i18n._(messageFWsBTs6));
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
    setState(null);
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
        setState(i18n._(messageFWsBTs6));
        return;
      }
      const data = await response.json();
      setItemsByType((previousRecord) => ({
        ...previousRecord,
        [chat]: data,
      }));
      toast.success(
        CoreI18n._({
          id: "uNTuV6" /* Deleted successfully! */,
        }),
      );
    } catch (error) {
      setState(i18n._(messageFWsBTs6));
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
  const length2 = sortedItems.length;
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
      <List
        data-element-id="shared-links-type-list"
        role="tablist"
        line="slateGlassStrong"
        layout="row"
        gap="2"
        fullWidth
        borderBottom
        antialiased
        opacity={isLoading ? "muted" : undefined}
        className="-mt-4"
      >
        {items.map((item) => (
          <Row as="li" justify="end" key={item.id} align="none">
            <Button
              data-element-id="shared-links-type-tab"
              data-element-key={item.id}
              layout="rowStart"
              gap="1"
              padding="wide"
              cursor="pointer"
              disabledCursor
              mutedText="light"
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
            </Button>
          </Row>
        ))}
      </List>
      {state ? (
        <Stack textSize="sm" textAlign="center" tone="error" my="4">
          {state}
        </Stack>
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
                      sortedLinksCount: length2,
                    }}
                  />
                </span>
              )}
            </Row>
            {length > 0 ? (
              <Row gap="3">
                <Row gap="2" tone="bodyLight">
                  <Button
                    data-element-id="shared-links-clear-selection-button"
                    onClick={() => updateRecord(false)}
                    variant="chip"
                    rounded="full"
                    transition="all"
                    padding="icon"
                  >
                    <CloseIcon className="w-4 h-4 shrink-0" />
                  </Button>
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
                    <TrashIcon className="w-4 h-4 shrink-0" />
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
                    <Field
                      data-element-id="shared-links-select-all-checkbox"
                      type="checkbox"
                      centered
                      focusLine="none"
                      variant="soft"
                      scale="box"
                      rounded="lg"
                      layout="none"
                      plainLook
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
                      <SortIndicator
                        className="ms-2 flex-none rounded"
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
                      <SortIndicator
                        className="ms-2 flex-none rounded"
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
                      <Field
                        data-element-id="shared-links-item-checkbox"
                        type="checkbox"
                        centered
                        focusLine="none"
                        variant="soft"
                        scale="box"
                        rounded="lg"
                        layout="none"
                        plainLook
                        checked={selectedIDs[item.id]}
                        onChange={(event) => {
                          event.stopPropagation();
                          updateRecord2(item.id);
                        }}
                      />
                    </RelativePaddedCell>
                    <TableCell tone="captionGray" scale="sm" px="3" py="4">
                      <Paragraph scale="sm" tone="strong">
                        {item.title}
                      </Paragraph>
                    </TableCell>
                    <MutedTableCell>
                      {new Date(item.createdAt).toLocaleString()}
                    </MutedTableCell>
                    <NarrowTableCell>
                      <Row justify="end" spaceX="4">
                        <div>
                          <TextLink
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
                            variant="linkSoft"
                            weight="semibold"
                            className="disabled:pointer-events-none disabled:text-gray-400"
                            target="_blank"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <Trans id="LuXP9q" /* Access */ />
                          </TextLink>
                        </div>
                        <Stack position="relative">
                          {id === item.id && (
                            <CenteredRow
                              fullWidth
                              position="absolute"
                              fullHeight
                              edges="topStart"
                            >
                              <LoadingSpinner />
                            </CenteredRow>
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
      ) : isDisabled || state ? (
        state ? null : (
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
