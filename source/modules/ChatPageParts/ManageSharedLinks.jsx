import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { xY, SharedLinkSortIcon } from "../ChatPage.jsx";
import { SmallCloseIcon } from "../icons/ReactIconsFiveGlyphPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { shareTypes, getApiOrigin, joinClassNames } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
export function ManageSharedLinks({ open, setOpen, initialType }) {
  let { i18n } = useLingui(),
    n = useChatRuntimeContext(),
    [i, r] = React.useState(false),
    [l, o] = React.useState(false),
    [d, c] = React.useState(null),
    [u, m] = React.useState({
      [shareTypes.CHAT]: [],
      [shareTypes.PLUGIN]: [],
      [shareTypes.CHARACTER]: [],
      [shareTypes.ARTIFACT]: [],
    }),
    [x, p] = React.useState(null),
    [b, j] = React.useState({}),
    [v, w] = React.useState({
      sortBy: "createdAt",
      order: "desc",
    }),
    [y, k] = React.useState(initialType || shareTypes.CHAT);
  React.useEffect(() => {
    let t = async () => {
      try {
        r(true);
        c(null);
        let e = await fetch(
          getApiOrigin(n.serverHostConfig?.orgURL) +
            `/api/shared-links?type=${y}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
          },
        );
        if (!e.ok) throw Error("Error on getting shared links");
        let t = await e.json();
        m((e) => ({
          ...e,
          [y]: t,
        }));
      } catch (error) {
        c(i18n._(xY));
        console.error("Error on getting shared links", error);
      } finally {
        j({});
        r(false);
      }
    };
    open && t();
    return () => {
      j({});
      w({
        sortBy: "sharedAt",
        order: "desc",
      });
      p(null);
    };
  }, [open, y, n.serverHostConfig, i18n]);
  let N = (e = true) => {
      j(
        u[y].reduce(
          (t, s) => ({
            ...t,
            [s.id]: e,
          }),
          {},
        ),
      );
    },
    C = (e) => {
      j({
        ...b,
        [e]: !b[e],
      });
    },
    _ = async ({ ids, isDeleteAll }) => {
      o(true);
      c(null);
      try {
        let s = await fetch(
          getApiOrigin(n.serverHostConfig?.orgURL) + "/api/shared-links",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
            body: JSON.stringify({
              ids,
              type: y,
              isDeleteAll,
            }),
          },
        );
        if (!s.ok) return void c(i18n._(xY));
        let i = await s.json();
        m((e) => ({
          ...e,
          [y]: i,
        }));
        toast.success(
          CoreI18n._({
            id: "uNTuV6",
          }),
        );
      } catch (error) {
        c(i18n._(xY));
        console.error(error);
      } finally {
        o(false);
        j({});
      }
    },
    O = async (e) => {
      o(true);
      w(
        v?.sortBy === e
          ? {
              sortBy: e,
              order: "asc" === v.order ? "desc" : v.order ? null : "asc",
            }
          : {
              sortBy: e,
              order: "asc",
            },
      );
      o(false);
    },
    S = Object.values(b).filter(Boolean).length,
    L = React.useMemo(
      () =>
        [...u[y]].sort((e, t) =>
          "createdAt" === v.sortBy
            ? "asc" === v.order
              ? new Date(e.createdAt) - new Date(t.createdAt)
              : new Date(t.createdAt) - new Date(e.createdAt)
            : "asc" === v.order
              ? (t.title || "").localeCompare(e.title || "")
              : (e.title || "").localeCompare(t.title || ""),
        ),
      [v, u, y],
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
      closeButtonClassName={l ? "opacity-50" : ""}
    >
      {l && (
        <div className="absolute top-0 start-0 w-full h-full bg-opacity-5 bg-black flex items-center justify-center z-10" />
      )}
      <div
        className={joinClassNames(
          "w-full mt-6 mb-4 flex",
          l ? "opacity-70" : "",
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
            ].map((e) => (
              <button
                data-element-id="manage-shared-links-type-tab"
                data-element-key={e.value}
                onClick={() => k(e.value)}
                className={joinClassNames(
                  "w-fit inline-flex items-center px-3 py-2 border text-sm rounded-md focus:outline-none gap-2 transition-colors justify-between",
                  "disabled:pointer-events-none",
                  y === e.value
                    ? "bg-blue-100 hover:bg-blue-200 text-black border-blue-500 dark:bg-gray-700 dark:text-white"
                    : "bg-gray-100 hover:bg-gray-200 border-transparent dark:bg-gray-800 dark:text-gray-300 text-gray-700",
                )}
                disabled={i}
                key={e.value}
              >
                <span className="flex items-center justify-center gap-2">
                  {e.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {d && <div className="text-sm text-center text-red-500 my-4">{d}</div>}
      {L.length > 0 ? (
        <div className={joinClassNames(l ? "opacity-70" : "")}>
          <div className="flex items-center justify-between">
            <div className="flex relative items-center">
              <div
                className={joinClassNames(
                  "absolute top-0 start-0 h-full flex items-center",
                  S > 0 ? "opacity-0 -z-10" : "",
                )}
              >
                <div className="flex items-center space-x-1">
                  <span className="font-semibold">
                    <Trans id="Dil_yn" />
                  </span>{" "}
                  {i ? <LoadingSpinner /> : <span>{L.length}</span>}
                </div>
              </div>
              <div
                className={joinClassNames(
                  S > 0 ? "opacity-1" : "opacity-0 pointer-events-none",
                  "flex items-center text-sm bg-gray-100 dark:bg-zinc-700 px-2 py-1.5 rounded-full",
                )}
              >
                <div
                  data-element-id="manage-shared-links-clear-selection-button"
                  className="hover:bg-gray-200 dark:hover:bg-zinc-600 rounded-full me-1 cursor-pointer"
                  onClick={() => N(false)}
                >
                  <SmallCloseIcon className="text-gray-500 dark:text-zinc-100 w-6 h-6" />
                </div>
                <p className="text-gray-500 dark:text-zinc-100">
                  <Trans
                    id="7HsnfO"
                    values={{
                      totalSelected: S,
                    }}
                    components={{
                      0: <b />,
                    }}
                  />
                  :
                </p>
                {l && !x ? (
                  <div className="mx-4 text-gray-500 font-semibold">
                    <LoadingSpinner />
                  </div>
                ) : (
                  <ConfirmationButton
                    data-element-id="manage-shared-links-delete-selected-button"
                    className="text-red-500 mx-2 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400"
                    onConfirmed={() => {
                      _({
                        ids: Object.keys(b).filter((e) => b[e]),
                      });
                    }}
                  >
                    <Trans id="cnGeoo" />
                  </ConfirmationButton>
                )}
              </div>
            </div>
            <div className="flex items-center justify-between">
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
            </div>
          </div>
          <div className="overflow-auto mt-3">
            <table className="w-full min-w-[540px] divide-y divide-gray-300 dark:divide-gray-600">
              <thead>
                <tr>
                  <th scope="col" className="relative px-7">
                    <input
                      data-element-id="manage-shared-links-select-all-checkbox"
                      type="checkbox"
                      className="absolute start-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                      checked={S === L.length}
                      onChange={(e) => {
                        N(e.target.checked);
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
                      onClick={() => O("title")}
                    >
                      <Trans id="MHrjPM" />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          "title" === v.sortBy && v.order
                            ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
                            : "invisible text-gray-500 group-hover:visible",
                          "asc" === v.order ? "-scale-y-100" : "",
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
                      onClick={() => O("createdAt")}
                    >
                      <Trans id="4DIWvs" />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          "createdAt" === v.sortBy && v.order
                            ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
                            : "invisible text-gray-500 group-hover:visible",
                          "asc" === v.order ? "-scale-y-100" : "",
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
                {L.map((e) => (
                  <tr
                    data-element-id="manage-shared-links-item"
                    data-element-key={e.id}
                    className={joinClassNames(
                      "cursor-pointer",
                      b[e.id]
                        ? "bg-blue-50 dark:bg-gray-900"
                        : "hover:bg-gray-50 dark:hover:bg-zinc-900",
                    )}
                    onClick={() => C(e.id)}
                    key={e.id}
                  >
                    <td className="relative px-7">
                      <input
                        data-element-id="manage-shared-links-item-checkbox"
                        type="checkbox"
                        className="absolute start-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                        checked={b[e.id]}
                        onChange={(t) => {
                          t.stopPropagation();
                          C(e.id);
                        }}
                      />
                    </td>
                    <td
                      className={joinClassNames(
                        "px-3 py-4 text-sm text-gray-500",
                      )}
                    >
                      <p className="font-medium text-gray-900 dark:text-white">
                        {e.title}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {new Date(e.createdAt).toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 w-[80px]">
                      <div className="flex justify-end items-center space-x-4">
                        <div>
                          <a
                            data-element-id="manage-shared-links-item-open-link"
                            href={
                              y === shareTypes.CHAT
                                ? `/share/${e.id}`
                                : y === shareTypes.CHARACTER
                                  ? `/characters/${e.id}`
                                  : y === shareTypes.ARTIFACT
                                    ? `/artifacts/${e.id}`
                                    : `/plugins/${e.id}`
                            }
                            className="font-semibold text-blue-500 hover:underline flex items-center justify-center gap-1"
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Trans id="LuXP9q" />
                          </a>
                        </div>
                        <div className="relative">
                          {x === e.id && (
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
                              x === e.id ? "opacity-0" : "",
                            )}
                            onConfirmed={async () => {
                              p(e.id);
                              await _({
                                ids: [e.id],
                              });
                              p(null);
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
            </table>
          </div>
        </div>
      ) : i || d ? (
        d ? null : (
          <div className="pt-8 pb-8 flex items-center justify-center">
            <LoadingSpinner />
          </div>
        )
      ) : (
        <div className="pb-8 pt-8 text-center">
          <Trans id="1dhpFr" />
        </div>
      )}
    </AppDialog>
  );
}
