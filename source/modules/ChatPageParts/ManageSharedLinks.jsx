import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { messageFWsBTs6, SharedLinkSortIcon } from "../ChatPage.jsx";
import { SmallCloseIcon } from "../icons/ReactIconsFiveGlyphPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { shareTypes, getApiOrigin, joinClassNames } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { RelativePaddedHeaderCell } from "../components/common/RelativePaddedHeaderCell.jsx";
import { RelativeHeaderCell } from "../components/common/RelativeHeaderCell.jsx";
import { RelativePaddedCell } from "../components/common/RelativePaddedCell.jsx";
import { NarrowTableCell } from "../components/common/NarrowTableCell.jsx";
export function ManageSharedLinks({ open, setOpen, initialType }) {
  let { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    [isDisabled, setIsDisabled] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    [record, setRecord] = React.useState({
      [shareTypes.CHAT]: [],
      [shareTypes.PLUGIN]: [],
      [shareTypes.CHARACTER]: [],
      [shareTypes.ARTIFACT]: [],
    }),
    [state2, setState2] = React.useState(null),
    [record2, setRecord2] = React.useState({}),
    [record3, setRecord3] = React.useState({
      sortBy: "createdAt",
      order: "desc",
    }),
    [state3, setState3] = React.useState(initialType || shareTypes.CHAT);
  React.useEffect(() => {
    let callback = async () => {
      try {
        setIsDisabled(true);
        setState(null);
        let response = await fetch(
          getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            `/api/shared-links?type=${state3}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
          },
        );
        if (!response.ok) throw Error("Error on getting shared links");
        let data = await response.json();
        setRecord((previousRecord) => ({
          ...previousRecord,
          [state3]: data,
        }));
      } catch (error) {
        setState(i18n._(messageFWsBTs6));
        console.error("Error on getting shared links", error);
      } finally {
        setRecord2({});
        setIsDisabled(false);
      }
    };
    open && callback();
    return () => {
      setRecord2({});
      setRecord3({
        sortBy: "sharedAt",
        order: "desc",
      });
      setState2(null);
    };
  }, [open, state3, chatRuntimeContext.serverHostConfig, i18n]);
  let callback2 = (value = true) => {
      setRecord2(
        record[state3].reduce(
          (accumulator, item) => ({
            ...accumulator,
            [item.id]: value,
          }),
          {},
        ),
      );
    },
    callback3 = (id) => {
      setRecord2({
        ...record2,
        [id]: !record2[id],
      });
    },
    _ = async ({ ids, isDeleteAll }) => {
      setFlag(true);
      setState(null);
      try {
        let response = await fetch(
          getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            "/api/shared-links",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
            body: JSON.stringify({
              ids,
              type: state3,
              isDeleteAll,
            }),
          },
        );
        if (!response.ok) return void setState(i18n._(messageFWsBTs6));
        let data = await response.json();
        setRecord((previousRecord) => ({
          ...previousRecord,
          [state3]: data,
        }));
        toast.success(
          CoreI18n._({
            id: "uNTuV6",
          }),
        );
      } catch (error) {
        setState(i18n._(messageFWsBTs6));
        console.error(error);
      } finally {
        setFlag(false);
        setRecord2({});
      }
    },
    callback4 = async (value) => {
      setFlag(true);
      setRecord3(
        record3?.sortBy === value
          ? {
              sortBy: value,
              order:
                record3.order === "asc" ? "desc" : record3.order ? null : "asc",
            }
          : {
              sortBy: value,
              order: "asc",
            },
      );
      setFlag(false);
    },
    length = Object.values(record2).filter(Boolean).length,
    items = React.useMemo(
      () =>
        [...record[state3]].sort((left, right) =>
          record3.sortBy === "createdAt"
            ? record3.order === "asc"
              ? new Date(left.createdAt) - new Date(right.createdAt)
              : new Date(right.createdAt) - new Date(left.createdAt)
            : record3.order === "asc"
              ? (right.title || "").localeCompare(left.title || "")
              : (left.title || "").localeCompare(right.title || ""),
        ),
      [record3, record, state3],
    );
  return (
    <AppDialog
      data-element-id="manage-shared-links-dialog"
      max={true}
      open={open}
      setOpen={setOpen}
      title={CoreI18n._({
        id: "4-XAJf",
      })}
      position="top"
      closeButtonClassName={flag ? "opacity-50" : ""}
    >
      {flag && (
        <div className="absolute top-0 start-0 w-full h-full bg-opacity-5 bg-black flex items-center justify-center z-10" />
      )}
      <Stack
        layout="row"
        fullWidth
        mb="4"
        mt="6"
        className={joinClassNames(flag ? "opacity-70" : "")}
      >
        <Stack mx="auto" overflow="hidden">
          <Stack
            layout="row"
            align="start"
            justify="start"
            gap="2"
            overflow="auto"
            className="whitespace-nowrap"
            pt="1"
            pb="3"
          >
            {[
              {
                label: <Trans id="8Q-lLG" />,
                value: shareTypes.CHAT,
              },
              {
                label: <Trans id="uHkL3b" />,
                value: shareTypes.CHARACTER,
              },
              {
                label: <Trans id="ohUJJM" />,
                value: shareTypes.PLUGIN,
              },
              {
                label: <Trans id="4_xiC_" />,
                value: shareTypes.ARTIFACT,
              },
            ].map((item) => (
              <Button
                data-element-id="manage-shared-links-type-tab"
                data-element-key={item.value}
                onClick={() => setState3(item.value)}
                rounded="md"
                layout="inlineRow"
                gap="2"
                transition="colors"
                scale="sm"
                padding="cozy"
                border
                className={joinClassNames(
                  "w-fit focus:outline-none justify-between disabled:pointer-events-none",
                  state3 === item.value
                    ? "bg-blue-100 hover:bg-blue-200 text-black border-blue-500 dark:bg-gray-700 dark:text-white"
                    : "bg-gray-100 hover:bg-gray-200 border-transparent dark:bg-gray-800 dark:text-gray-300 text-gray-700",
                )}
                disabled={isDisabled}
                key={item.value}
              >
                <Text layout="row" className="justify-center" gap="2">
                  {item.label}
                </Text>
              </Button>
            ))}
          </Stack>
        </Stack>
      </Stack>
      {state && (
        <Stack textSize="sm" textAlign="center" className="text-red-500" my="4">
          {state}
        </Stack>
      )}
      {items.length > 0 ? (
        <div className={joinClassNames(flag ? "opacity-70" : "")}>
          <Stack layout="row" align="center" justify="between">
            <Stack layout="row" position="relative" align="center">
              <Stack
                layout="row"
                align="center"
                position="absolute"
                fullHeight
                className={joinClassNames(
                  "top-0 start-0",
                  length > 0 ? "opacity-0 -z-10" : "",
                )}
              >
                <Stack layout="row" align="center" spaceX="1">
                  <Text weight="semibold">
                    <Trans id="Dil_yn" />
                  </Text>{" "}
                  {isDisabled ? (
                    <LoadingSpinner />
                  ) : (
                    <span>{items.length}</span>
                  )}
                </Stack>
              </Stack>
              <Stack
                layout="row"
                align="center"
                rounded="full"
                textSize="sm"
                px="2"
                py="1.5"
                className={joinClassNames(
                  "bg-gray-100 dark:bg-zinc-700",
                  length > 0 ? "opacity-1" : "opacity-0 pointer-events-none",
                )}
              >
                <div
                  data-element-id="manage-shared-links-clear-selection-button"
                  className="hover:bg-gray-200 dark:hover:bg-zinc-600 rounded-full me-1 cursor-pointer"
                  onClick={() => callback2(false)}
                >
                  <SmallCloseIcon className="text-gray-500 dark:text-zinc-100 w-6 h-6" />
                </div>
                <Text as="p" tone="captionGray" className="dark:text-zinc-100">
                  <Trans
                    id="7HsnfO"
                    values={{
                      totalSelected: length,
                    }}
                    components={{
                      0: <b />,
                    }}
                  />
                  :
                </Text>
                {flag && !state2 ? (
                  <Stack mx="4" className="text-gray-500" weight="semibold">
                    <LoadingSpinner />
                  </Stack>
                ) : (
                  <ConfirmationButton
                    data-element-id="manage-shared-links-delete-selected-button"
                    className="text-red-500 mx-2 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400"
                    onConfirmed={() => {
                      _({
                        ids: Object.keys(record2).filter(
                          (item) => record2[item],
                        ),
                      });
                    }}
                  >
                    <Trans id="cnGeoo" />
                  </ConfirmationButton>
                )}
              </Stack>
            </Stack>
            <Stack layout="row" align="center" justify="between">
              <ConfirmationButton
                data-element-id="manage-shared-links-delete-all-button"
                className="text-red-500 mx-2 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400"
                onConfirmed={() => {
                  _({
                    isDeleteAll: true,
                  });
                }}
              >
                <Trans id="KZN4Lc" />
              </ConfirmationButton>
            </Stack>
          </Stack>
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
                        callback2(event.target.checked);
                      }}
                    />
                  </RelativePaddedHeaderCell>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-start text-sm font-semibold text-gray-900 dark:text-white"
                  >
                    <button
                      data-element-id="manage-shared-links-sort-title-button"
                      type="button"
                      className="group inline-flex"
                      onClick={() => callback4("title")}
                    >
                      <Trans id="MHrjPM" />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          record3.sortBy === "title" && record3.order
                            ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
                            : "invisible text-gray-500 group-hover:visible",
                          record3.order === "asc" ? "-scale-y-100" : "",
                        )}
                      >
                        <SharedLinkSortIcon
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-start text-sm font-semibold text-gray-900 dark:text-white w-[182px]"
                  >
                    <button
                      data-element-id="manage-shared-links-sort-created-button"
                      type="button"
                      className="group inline-flex"
                      onClick={() => callback4("createdAt")}
                    >
                      <Trans id="4DIWvs" />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          record3.sortBy === "createdAt" && record3.order
                            ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
                            : "invisible text-gray-500 group-hover:visible",
                          record3.order === "asc" ? "-scale-y-100" : "",
                        )}
                      >
                        <SharedLinkSortIcon
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </th>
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
                      record2[item.id]
                        ? "bg-blue-50 dark:bg-gray-900"
                        : "hover:bg-gray-50 dark:hover:bg-zinc-900",
                    )}
                    onClick={() => callback3(item.id)}
                    key={item.id}
                  >
                    <RelativePaddedCell>
                      <input
                        data-element-id="manage-shared-links-item-checkbox"
                        type="checkbox"
                        className="absolute start-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                        checked={record2[item.id]}
                        onChange={(event) => {
                          event.stopPropagation();
                          callback3(item.id);
                        }}
                      />
                    </RelativePaddedCell>
                    <td
                      className={joinClassNames(
                        "px-3 py-4 text-sm text-gray-500",
                      )}
                    >
                      <p className="font-medium text-gray-900 dark:text-white">
                        {item.title}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                    <NarrowTableCell>
                      <Stack
                        layout="row"
                        justify="end"
                        align="center"
                        spaceX="4"
                      >
                        <div>
                          <a
                            data-element-id="manage-shared-links-item-open-link"
                            href={
                              state3 === shareTypes.CHAT
                                ? `/share/${item.id}`
                                : state3 === shareTypes.CHARACTER
                                  ? `/characters/${item.id}`
                                  : state3 === shareTypes.ARTIFACT
                                    ? `/artifacts/${item.id}`
                                    : `/plugins/${item.id}`
                            }
                            className="font-semibold text-blue-500 hover:underline flex items-center justify-center gap-1"
                            target="_blank"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <Trans id="LuXP9q" />
                          </a>
                        </div>
                        <Stack position="relative">
                          {state2 === item.id && (
                            <Stack
                              layout="row"
                              align="center"
                              justify="center"
                              fullWidth
                              position="absolute"
                              fullHeight
                              className={joinClassNames("start-0 top-0")}
                            >
                              <LoadingSpinner />
                            </Stack>
                          )}
                          <ConfirmationButton
                            data-element-id="manage-shared-links-item-delete-button"
                            className={joinClassNames(
                              "text-red-500 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400 min-w-[44px]",
                              state2 === item.id ? "opacity-0" : "",
                            )}
                            onConfirmed={async () => {
                              setState2(item.id);
                              await _({
                                ids: [item.id],
                              });
                              setState2(null);
                            }}
                          >
                            <Trans id="cnGeoo" />
                          </ConfirmationButton>
                        </Stack>
                      </Stack>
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
          <Trans id="1dhpFr" />
        </Stack>
      )}
    </AppDialog>
  );
}
