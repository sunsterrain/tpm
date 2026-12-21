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
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
    callback3 = (value) => {
      setRecord2({
        ...record2,
        [value]: !record2[value],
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
                "asc" === record3.order ? "desc" : record3.order ? null : "asc",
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
          "createdAt" === record3.sortBy
            ? "asc" === record3.order
              ? new Date(left.createdAt) - new Date(right.createdAt)
              : new Date(right.createdAt) - new Date(left.createdAt)
            : "asc" === record3.order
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
      <div
        className={joinClassNames(
          "w-full mt-6 mb-4 flex",
          flag ? "opacity-70" : "",
        )}
      >
        <div className="mx-auto overflow-hidden">
          <div className="flex items-start justify-start gap-2 overflow-auto whitespace-nowrap pt-1 pb-3">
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
              <button
                data-element-id="manage-shared-links-type-tab"
                data-element-key={item.value}
                onClick={() => setState3(item.value)}
                className={joinClassNames(
                  "w-fit inline-flex items-center px-3 py-2 border text-sm rounded-md focus:outline-none gap-2 transition-colors justify-between",
                  "disabled:pointer-events-none",
                  state3 === item.value
                    ? "bg-blue-100 hover:bg-blue-200 text-black border-blue-500 dark:bg-gray-700 dark:text-white"
                    : "bg-gray-100 hover:bg-gray-200 border-transparent dark:bg-gray-800 dark:text-gray-300 text-gray-700",
                )}
                disabled={isDisabled}
                key={item.value}
              >
                <Text as="span" layout="row" gap="2" className="justify-center">
                  {item.label}
                </Text>
              </button>
            ))}
          </div>
        </div>
      </div>
      {state && (
        <div className="text-sm text-center text-red-500 my-4">{state}</div>
      )}
      {items.length > 0 ? (
        <div className={joinClassNames(flag ? "opacity-70" : "")}>
          <Stack layout="row" align="center" justify="between">
            <Stack layout="row" align="center" position="relative">
              <div
                className={joinClassNames(
                  "absolute top-0 start-0 h-full flex items-center",
                  length > 0 ? "opacity-0 -z-10" : "",
                )}
              >
                <Stack layout="row" align="center" className="space-x-1">
                  <Text as="span" weight="semibold">
                    <Trans id="Dil_yn" />
                  </Text>{" "}
                  {isDisabled ? (
                    <LoadingSpinner />
                  ) : (
                    <span>{items.length}</span>
                  )}
                </Stack>
              </div>
              <div
                className={joinClassNames(
                  length > 0 ? "opacity-1" : "opacity-0 pointer-events-none",
                  "flex items-center text-sm bg-gray-100 dark:bg-zinc-700 px-2 py-1.5 rounded-full",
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
                  <div className="mx-4 text-gray-500 font-semibold">
                    <LoadingSpinner />
                  </div>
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
              </div>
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
          <div className="overflow-auto mt-3">
            <table className="w-full min-w-[540px] divide-y divide-gray-300 dark:divide-gray-600">
              <thead>
                <tr>
                  <th scope="col" className="relative px-7">
                    <input
                      data-element-id="manage-shared-links-select-all-checkbox"
                      type="checkbox"
                      className="absolute start-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                      checked={length === items.length}
                      onChange={(event) => {
                        callback2(event.target.checked);
                      }}
                    />
                  </th>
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
                          "title" === record3.sortBy && record3.order
                            ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
                            : "invisible text-gray-500 group-hover:visible",
                          "asc" === record3.order ? "-scale-y-100" : "",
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
                          "createdAt" === record3.sortBy && record3.order
                            ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
                            : "invisible text-gray-500 group-hover:visible",
                          "asc" === record3.order ? "-scale-y-100" : "",
                        )}
                      >
                        <SharedLinkSortIcon
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </th>
                  <th scope="col" className="relative py-3.5 ps-3 pe-0" />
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
                    <td className="relative px-7">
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
                    </td>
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
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 w-[80px]">
                      <Stack
                        layout="row"
                        align="center"
                        justify="end"
                        className="space-x-4"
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
                            <div
                              className={joinClassNames(
                                "absolute start-0 top-0 w-full h-full flex items-center justify-center",
                              )}
                            >
                              <LoadingSpinner />
                            </div>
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : isDisabled || state ? (
        state ? null : (
          <Stack
            layout="row"
            align="center"
            justify="center"
            className="pt-8 pb-8"
          >
            <LoadingSpinner />
          </Stack>
        )
      ) : (
        <div className="pb-8 pt-8 text-center">
          <Trans id="1dhpFr" />
        </div>
      )}
    </AppDialog>
  );
}
