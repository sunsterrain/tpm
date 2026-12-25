import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { messageFWsBTs6 } from "../ChatPage.jsx";
import { SmallCloseIcon } from "../icons/ReactIconsFiveGlyphPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { shareTypes, getApiOrigin } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { RelativePaddedHeaderCell } from "../components/common/RelativePaddedHeaderCell.jsx";
import { RelativeHeaderCell } from "../components/common/RelativeHeaderCell.jsx";
import { RelativePaddedCell } from "../components/common/RelativePaddedCell.jsx";
import { NarrowTableCell } from "../components/common/NarrowTableCell.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { TableCell } from "../components/ui/TableCell.jsx";
import { TableHeader } from "../components/ui/TableHeader.jsx";
export function ManageSharedLinks({ open, setOpen, initialType }) {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isDisabled, setIsDisabled] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [state, setState] = useState(null);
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
        setState(null);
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
        const data = await response.json();
        setLinksByType((previousRecord) => ({
          ...previousRecord,
          [character]: data,
        }));
      } catch (error) {
        setState(i18n._(messageFWsBTs6));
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
            type: character,
            isDeleteAll,
          }),
        },
      );
      if (!response.ok) {
        setState(i18n._(messageFWsBTs6));
        return;
      }
      const data = await response.json();
      setLinksByType((previousRecord) => ({
        ...previousRecord,
        [character]: data,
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
      {isBusy && (
        <Stack
          edges="topStart"
          layout="row"
          align="center"
          justify="center"
          fullWidth
          position="absolute"
          fullHeight
          fill="black"
          layer="10"
          className="bg-opacity-5"
        />
      )}
      <Row
        fullWidth
        mb="4"
        mt="6"
        opacity={isBusy ? "muted" : undefined}
        align="none"
      >
        <Stack mx="auto" overflow="hidden">
          <Row
            align="start"
            justify="start"
            gap="2"
            overflow="auto"
            nowrap
            pt="1"
            pb="3"
          >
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
              <Button
                data-element-id="manage-shared-links-type-tab"
                data-element-key={item.value}
                onClick={() => setCharacter(item.value)}
                rounded="md"
                layout="inlineRow"
                gap="2"
                transition="colors"
                scale="sm"
                padding="cozy"
                border
                focusOutline="none"
                w="fit"
                justify="between"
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
              </Button>
            ))}
          </Row>
        </Stack>
      </Row>
      {state && (
        <Stack textSize="sm" textAlign="center" tone="error" my="4">
          {state}
        </Stack>
      )}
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
              <Row
                rounded="full"
                textSize="sm"
                px="2"
                py="1.5"
                fill="grayMist"
                className={joinClassNames(
                  "dark:bg-zinc-700",
                  length > 0 ? "opacity-1" : "opacity-0 pointer-events-none",
                )}
              >
                <Box
                  data-element-id="manage-shared-links-clear-selection-button"
                  rounded="full"
                  cursor="pointer"
                  me="1"
                  className="hover:bg-gray-200 dark:hover:bg-zinc-600"
                  onClick={() => updateRecord(false)}
                >
                  <SmallCloseIcon className="text-gray-500 dark:text-zinc-100 w-6 h-6" />
                </Box>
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
              </Row>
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
            <table className="w-full min-w-[540px] divide-y divide-gray-300 dark:divide-gray-600">
              <thead>
                <tr>
                  <RelativePaddedHeaderCell scope="col">
                    <input
                      data-element-id="manage-shared-links-select-all-checkbox"
                      type="checkbox"
                      className="absolute start-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                      checked={length === items.length}
                      onChange={(event) => {
                        updateRecord(event.target.checked);
                      }}
                    />
                  </RelativePaddedHeaderCell>
                  <TableHeader
                    scope="col"
                    tone="grayStrong"
                    scale="sm"
                    weight="semibold"
                    layout="start"
                    px="3"
                    className="py-3.5"
                  >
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
                  </TableHeader>
                  <TableHeader
                    scope="col"
                    tone="grayStrong"
                    scale="sm"
                    weight="semibold"
                    layout="start"
                    px="3"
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
                  </TableHeader>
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
                      <input
                        data-element-id="manage-shared-links-item-checkbox"
                        type="checkbox"
                        className="absolute start-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                        checked={selectedIDs[item.id]}
                        onChange={(event) => {
                          event.stopPropagation();
                          updateRecord2(item.id);
                        }}
                      />
                    </RelativePaddedCell>
                    <TableCell tone="captionGray" scale="sm" px="3" py="4">
                      <Paragraph tone="grayStrong" weight="medium">
                        {item.title}
                      </Paragraph>
                    </TableCell>
                    <TableCell
                      tone="captionGray"
                      scale="sm"
                      nowrap
                      px="3"
                      py="4"
                    >
                      {new Date(item.createdAt).toLocaleString()}
                    </TableCell>
                    <NarrowTableCell>
                      <Row justify="end" spaceX="4">
                        <div>
                          <Anchor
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
                            layout="row"
                            tone="accentLight"
                            weight="semibold"
                            gap="1"
                            justify="center"
                            underlineOnHover
                            target="_blank"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <Trans id="LuXP9q" /* Access */ />
                          </Anchor>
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
            </table>
          </Stack>
        </div>
      ) : isDisabled || state ? (
        state ? null : (
          <Stack pt="8" pb="8" layout="row" align="center" justify="center">
            <LoadingSpinner />
          </Stack>
        )
      ) : (
        <Stack pb="8" pt="8" textAlign="center">
          <Trans id="1dhpFr" /* No results. */ />
        </Stack>
      )}
    </AppDialog>
  );
}
