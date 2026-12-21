import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { messageFWsBTs6 } from "../Account.jsx";
import { shareTypes, getApiOrigin, joinClassNames } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import { Column4Y } from "../components/layout/Column.jsx";
import { SharedLinksBackButton } from "../components/buttons/SharedLinksBackButton.jsx";
import { SectionHeading } from "../components/text/Headings.jsx";
import { SemiboldText } from "../components/text/Text.jsx";
import { Row3 } from "../components/layout/Row.jsx";
import { SharedLinksClearSelectionButton } from "../components/buttons/SharedLinksClearSelectionButton.jsx";
import { SharedLinksList } from "../components/tables/SharedLinksList.jsx";
import { SharedLinksSelectAllCheckbox } from "../components/forms/SharedLinksSelectAllCheckbox.jsx";
import { SharedLinksSortTitleButton } from "../components/buttons/SharedLinksSortTitleButton.jsx";
import { SharedLinksSortDateButton } from "../components/buttons/SharedLinksSortDateButton.jsx";
import { SharedLinksItemCheckbox } from "../components/forms/SharedLinksItemCheckbox.jsx";
import { SharedLinksItemOpenLink } from "../components/links/SharedLinksItemOpenLink.jsx";
export function SharedLinks({ onBackButtonClicked }) {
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
    items = [
      {
        label: <Trans id="8Q-lLG" />,
        id: shareTypes.CHAT,
      },
      {
        label: <Trans id="uHkL3b" />,
        id: shareTypes.CHARACTER,
      },
      {
        label: <Trans id="ohUJJM" />,
        id: shareTypes.PLUGIN,
      },
      {
        label: <Trans id="4_xiC_" />,
        id: shareTypes.ARTIFACT,
      },
    ],
    [state3, setState3] = React.useState(shareTypes.CHAT);
  React.useEffect(() => {
    (async () => {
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
    })();
    return () => {
      setRecord2({});
      setRecord3({
        sortBy: "sharedAt",
        order: "desc",
      });
      setState2(null);
    };
  }, [state3, chatRuntimeContext.serverHostConfig, i18n]);
  let callback = (value = true) => {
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
    callback2 = (value) => {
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
    callback3 = async (value) => {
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
    items2 = React.useMemo(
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
    ),
    length2 = items2.length;
  return (
    <div className="flex flex-col gap-y-4 min-h-[450px]">
      <Column4Y>
        <SharedLinksBackButton
          onClick={() => {
            onBackButtonClicked();
          }}
        >
          <ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
          <Trans id="h4ON-K" />
        </SharedLinksBackButton>
        <SectionHeading>
          <Trans id="4-XAJf" />
        </SectionHeading>
      </Column4Y>
      <ul
        data-element-id="shared-links-type-list"
        role="tablist"
        className={joinClassNames(
          "w-full flex -mt-4",
          flag ? "opacity-70" : "",
          "w-full border-b border-slate-200 dark:border-white/20 flex gap-2 antialiased",
        )}
      >
        {items.map((item) => (
          <li className="flex justify-end" key={item.id}>
            <button
              data-element-id="shared-links-type-tab"
              data-element-key={item.id}
              className={joinClassNames(
                "py-4 px-4 flex justify-start items-center gap-1 cursor-pointer disabled:cursor-default disabled:text-neutral-400",
                state3 === item.id
                  ? "border-b-2 border-blue-600 text-blue-600 disabled:border-neutral-400 dark:border-blue-500 dark:text-blue-500"
                  : "border-b-2 border-transparent text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500",
              )}
              onClick={() => setState3(item.id)}
              disabled={isDisabled}
            >
              <span className="text-sm font-semibold">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
      {state ? (
        <div className="text-sm text-center text-red-500 my-4">{state}</div>
      ) : null}
      {items2.length > 0 ? (
        <div
          className={joinClassNames(
            flag ? "opacity-70" : "",
            "flex flex-col gap-y-4",
          )}
        >
          <div
            className={joinClassNames(
              length > 0 ? "px-4 py-2" : "p-4",
              "flex gap-4 items-center justify-between bg-slate-50 dark:bg-white/5 rounded-xl",
            )}
          >
            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
              <SemiboldText>
                <Trans id="Dil_yn" />
              </SemiboldText>{" "}
              {isDisabled ? (
                <LoadingSpinner />
              ) : (
                <span>
                  <Trans
                    id="_u-62Z"
                    values={{
                      sortedLinksCount: length2,
                    }}
                  />
                </span>
              )}
            </div>
            {length > 0 ? (
              <Row3>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <SharedLinksClearSelectionButton
                    onClick={() => callback(false)}
                  >
                    <CloseIcon className="w-4 h-4 shrink-0" />
                  </SharedLinksClearSelectionButton>
                  <span>
                    {length} <Trans id="-6YAwo" />
                  </span>
                </div>
                <ConfirmationButton
                  data-element-id="shared-links-delete-selected-button"
                  className="gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-red-600 text-white justify-center items-center inline-flex focus-visible:outline-red-600 focus-visible:outline-offset-2 overflow-hidden relative"
                  onConfirmed={() => {
                    _({
                      isDeleteAll: true,
                    });
                  }}
                  disabled={0 === length || flag}
                  confirmText={() => (
                    <span
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "GdhD7H",
                      })}
                      className="text-white font-medium px-2.5"
                    >
                      <Trans id="Aqw8Kb" />
                    </span>
                  )}
                >
                  {flag && !state2 ? (
                    <div className="me-0.5 text-slate-600 dark:text-slate-400">
                      <LoadingSpinner />
                    </div>
                  ) : (
                    <TrashIcon className="w-4 h-4 shrink-0" />
                  )}
                  <Trans id="cnGeoo" />
                </ConfirmationButton>
              </Row3>
            ) : null}
          </div>
          <div className="overflow-auto">
            <SharedLinksList>
              <thead>
                <tr>
                  <th scope="col" className="relative px-7">
                    <SharedLinksSelectAllCheckbox
                      type="checkbox"
                      checked={length === items2.length}
                      onChange={(event) => {
                        callback(event.target.checked);
                      }}
                    />
                  </th>
                  <th
                    scope="col"
                    className="font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white"
                  >
                    <SharedLinksSortTitleButton
                      type="button"
                      onClick={() => callback3("title")}
                    >
                      <Trans id="MHrjPM" />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          "title" === record3.sortBy && record3.order
                            ? "text-slate-600 dark:text-slate-300"
                            : "invisible",
                          "asc" === record3.order ? "-scale-y-100" : "",
                        )}
                      >
                        <ChevronDownIcon
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </SharedLinksSortTitleButton>
                  </th>
                  <th
                    scope="col"
                    className="font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white"
                  >
                    <SharedLinksSortDateButton
                      type="button"
                      onClick={() => callback3("createdAt")}
                    >
                      <Trans id="4DIWvs" />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          "createdAt" === record3.sortBy && record3.order
                            ? "text-slate-600 dark:text-slate-300"
                            : "invisible text-gray-500",
                          "asc" === record3.order ? "-scale-y-100" : "",
                        )}
                      >
                        <ChevronDownIcon
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </SharedLinksSortDateButton>
                  </th>
                  <th scope="col" className="relative py-3.5 ps-3 pe-0" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {items2.map((item) => (
                  <tr
                    data-element-id="shared-links-item"
                    data-element-key={item.id}
                    className={joinClassNames(
                      "transition-all cursor-pointer",
                      record2[item.id]
                        ? "bg-slate-900/10 dark:bg-white/10"
                        : "hover:bg-slate-900/5 dark:hover:bg-white/5",
                    )}
                    onClick={() => callback2(item.id)}
                    key={item.id}
                  >
                    <td className="relative px-7">
                      <SharedLinksItemCheckbox
                        type="checkbox"
                        checked={record2[item.id]}
                        onChange={(event) => {
                          event.stopPropagation();
                          callback2(item.id);
                        }}
                      />
                    </td>
                    <td
                      className={joinClassNames(
                        "px-3 py-4 text-sm text-gray-500",
                      )}
                    >
                      <p className="text-sm text-slate-900 dark:text-white">
                        {item.title}
                      </p>
                    </td>
                    <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 w-[80px]">
                      <div className="flex justify-end items-center space-x-4">
                        <div>
                          <SharedLinksItemOpenLink
                            href={
                              state3 === shareTypes.CHAT
                                ? `/share/${item.id}`
                                : state3 === shareTypes.CHARACTER
                                  ? `/characters/${item.id}`
                                  : state3 === shareTypes.ARTIFACT
                                    ? `/artifacts/${item.id}`
                                    : `/plugins/${item.id}`
                            }
                            target="_blank"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <Trans id="LuXP9q" />
                          </SharedLinksItemOpenLink>
                        </div>
                        <div className="relative">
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
                            data-element-id="shared-links-item-delete-button"
                            className={joinClassNames(
                              "text-red-600 dark:text-red-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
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
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </SharedLinksList>
          </div>
        </div>
      ) : isDisabled || state ? (
        state ? null : (
          <div className="pt-8 pb-8 flex items-center justify-center">
            <LoadingSpinner />
          </div>
        )
      ) : (
        <div className="text-slate-600 dark:text-slate-300 pb-8 pt-8 text-center">
          <Trans id="Ev2r9A" />
        </div>
      )}
    </div>
  );
}
