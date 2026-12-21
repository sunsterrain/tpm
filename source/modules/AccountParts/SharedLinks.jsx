import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { tn } from "../Account.jsx";
import { shareTypes, getApiOrigin, joinClassNames } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
export function SharedLinks({ onBackButtonClicked }) {
  let { i18n } = useLingui(),
    i = useChatRuntimeContext(),
    [r, n] = React.useState(false),
    [d, o] = React.useState(false),
    [u, x] = React.useState(null),
    [m, h] = React.useState({
      [shareTypes.CHAT]: [],
      [shareTypes.PLUGIN]: [],
      [shareTypes.CHARACTER]: [],
      [shareTypes.ARTIFACT]: [],
    }),
    [f, p] = React.useState(null),
    [b, g] = React.useState({}),
    [j, y] = React.useState({
      sortBy: "createdAt",
      order: "desc",
    }),
    w = [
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
    [N, C] = React.useState(shareTypes.CHAT);
  React.useEffect(() => {
    (async () => {
      try {
        n(true);
        x(null);
        let e = await fetch(
          getApiOrigin(i.serverHostConfig?.orgURL) +
            `/api/shared-links?type=${N}`,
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
        h((e) => ({
          ...e,
          [N]: t,
        }));
      } catch (error) {
        x(i18n._(tn));
        console.error("Error on getting shared links", error);
      } finally {
        g({});
        n(false);
      }
    })();
    return () => {
      g({});
      y({
        sortBy: "sharedAt",
        order: "desc",
      });
      p(null);
    };
  }, [N, i.serverHostConfig, i18n]);
  let O = (e = true) => {
      g(
        m[N].reduce(
          (t, s) => ({
            ...t,
            [s.id]: e,
          }),
          {},
        ),
      );
    },
    S = (e) => {
      g({
        ...b,
        [e]: !b[e],
      });
    },
    _ = async ({ ids, isDeleteAll }) => {
      o(true);
      x(null);
      try {
        let s = await fetch(
          getApiOrigin(i.serverHostConfig?.orgURL) + "/api/shared-links",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
            body: JSON.stringify({
              ids,
              type: N,
              isDeleteAll,
            }),
          },
        );
        if (!s.ok) return void x(i18n._(tn));
        let r = await s.json();
        h((e) => ({
          ...e,
          [N]: r,
        }));
        toast.success(
          CoreI18n._({
            id: "uNTuV6",
          }),
        );
      } catch (error) {
        x(i18n._(tn));
        console.error(error);
      } finally {
        o(false);
        g({});
      }
    },
    L = async (e) => {
      o(true);
      y(
        j?.sortBy === e
          ? {
              sortBy: e,
              order: "asc" === j.order ? "desc" : j.order ? null : "asc",
            }
          : {
              sortBy: e,
              order: "asc",
            },
      );
      o(false);
    },
    A = Object.values(b).filter(Boolean).length,
    E = React.useMemo(
      () =>
        [...m[N]].sort((e, t) =>
          "createdAt" === j.sortBy
            ? "asc" === j.order
              ? new Date(e.createdAt) - new Date(t.createdAt)
              : new Date(t.createdAt) - new Date(e.createdAt)
            : "asc" === j.order
              ? (t.title || "").localeCompare(e.title || "")
              : (e.title || "").localeCompare(t.title || ""),
        ),
      [j, m, N],
    ),
    R = E.length;
  return (
    <div className="flex flex-col gap-y-4 min-h-[450px]">
      <div className="flex flex-col gap-y-4">
        <button
          data-element-id="shared-links-back-button"
          onClick={() => {
            onBackButtonClicked();
          }}
          className="font-medium hover:text-blue-700 dark:hover:text-blue-400 flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400"
        >
          <ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
          <Trans id="h4ON-K" />
        </button>
        <h3 className="text-xl font-bold">
          <Trans id="4-XAJf" />
        </h3>
      </div>
      <ul
        data-element-id="shared-links-type-list"
        role="tablist"
        className={joinClassNames(
          "w-full flex -mt-4",
          d ? "opacity-70" : "",
          "w-full border-b border-slate-200 dark:border-white/20 flex gap-2 antialiased",
        )}
      >
        {w.map((e) => (
          <li className="flex justify-end" key={e.id}>
            <button
              data-element-id="shared-links-type-tab"
              data-element-key={e.id}
              className={joinClassNames(
                "py-4 px-4 flex justify-start items-center gap-1 cursor-pointer disabled:cursor-default disabled:text-neutral-400",
                N === e.id
                  ? "border-b-2 border-blue-600 text-blue-600 disabled:border-neutral-400 dark:border-blue-500 dark:text-blue-500"
                  : "border-b-2 border-transparent text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500",
              )}
              onClick={() => C(e.id)}
              disabled={r}
            >
              <span className="text-sm font-semibold">{e.label}</span>
            </button>
          </li>
        ))}
      </ul>
      {u ? (
        <div className="text-sm text-center text-red-500 my-4">{u}</div>
      ) : null}
      {E.length > 0 ? (
        <div
          className={joinClassNames(
            d ? "opacity-70" : "",
            "flex flex-col gap-y-4",
          )}
        >
          <div
            className={joinClassNames(
              A > 0 ? "px-4 py-2" : "p-4",
              "flex gap-4 items-center justify-between bg-slate-50 dark:bg-white/5 rounded-xl",
            )}
          >
            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
              <span className="font-semibold">
                <Trans id="Dil_yn" />
              </span>{" "}
              {r ? (
                <LoadingSpinner />
              ) : (
                <span>
                  <Trans
                    id="_u-62Z"
                    values={{
                      sortedLinksCount: R,
                    }}
                  />
                </span>
              )}
            </div>
            {A > 0 ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <button
                    data-element-id="shared-links-clear-selection-button"
                    onClick={() => O(false)}
                    className="bg-slate-900/10 hover:bg-slate-900/20 transition-all dark:bg-white/10 dark:hover:bg-white/20 active:bg-slate-900/25 dark:active:bg-white/25 rounded-full p-1"
                  >
                    <CloseIcon className="w-4 h-4 shrink-0" />
                  </button>
                  <span>
                    {A} <Trans id="-6YAwo" />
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
                  disabled={0 === A || d}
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
                  {d && !f ? (
                    <div className="me-0.5 text-slate-600 dark:text-slate-400">
                      <LoadingSpinner />
                    </div>
                  ) : (
                    <TrashIcon className="w-4 h-4 shrink-0" />
                  )}
                  <Trans id="cnGeoo" />
                </ConfirmationButton>
              </div>
            ) : null}
          </div>
          <div className="overflow-auto">
            <table
              data-element-id="shared-links-list"
              className="w-full min-w-[540px] divide-y divide-slate-900/10 dark:divide-white/10"
            >
              <thead>
                <tr>
                  <th scope="col" className="relative px-7">
                    <input
                      data-element-id="shared-links-select-all-checkbox"
                      type="checkbox"
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0"
                      checked={A === E.length}
                      onChange={(e) => {
                        O(e.target.checked);
                      }}
                    />
                  </th>
                  <th
                    scope="col"
                    className="font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white"
                  >
                    <button
                      data-element-id="shared-links-sort-title-button"
                      type="button"
                      className="inline-flex items-center gap-2"
                      onClick={() => L("title")}
                    >
                      <Trans id="MHrjPM" />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          "title" === j.sortBy && j.order
                            ? "text-slate-600 dark:text-slate-300"
                            : "invisible",
                          "asc" === j.order ? "-scale-y-100" : "",
                        )}
                      >
                        <ChevronDownIcon
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </th>
                  <th
                    scope="col"
                    className="font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white"
                  >
                    <button
                      data-element-id="shared-links-sort-date-button"
                      type="button"
                      className="items-center gap-2 inline-flex"
                      onClick={() => L("createdAt")}
                    >
                      <Trans id="4DIWvs" />
                      <span
                        className={joinClassNames(
                          "ms-2 flex-none rounded",
                          "createdAt" === j.sortBy && j.order
                            ? "text-slate-600 dark:text-slate-300"
                            : "invisible text-gray-500",
                          "asc" === j.order ? "-scale-y-100" : "",
                        )}
                      >
                        <ChevronDownIcon
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </th>
                  <th scope="col" className="relative py-3.5 ps-3 pe-0" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {E.map((e) => (
                  <tr
                    data-element-id="shared-links-item"
                    data-element-key={e.id}
                    className={joinClassNames(
                      "transition-all cursor-pointer",
                      b[e.id]
                        ? "bg-slate-900/10 dark:bg-white/10"
                        : "hover:bg-slate-900/5 dark:hover:bg-white/5",
                    )}
                    onClick={() => S(e.id)}
                    key={e.id}
                  >
                    <td className="relative px-7">
                      <input
                        data-element-id="shared-links-item-checkbox"
                        type="checkbox"
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0"
                        checked={b[e.id]}
                        onChange={(t) => {
                          t.stopPropagation();
                          S(e.id);
                        }}
                      />
                    </td>
                    <td
                      className={joinClassNames(
                        "px-3 py-4 text-sm text-gray-500",
                      )}
                    >
                      <p className="text-sm text-slate-900 dark:text-white">
                        {e.title}
                      </p>
                    </td>
                    <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400">
                      {new Date(e.createdAt).toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 w-[80px]">
                      <div className="flex justify-end items-center space-x-4">
                        <div>
                          <a
                            data-element-id="shared-links-item-open-link"
                            href={
                              N === shareTypes.CHAT
                                ? `/share/${e.id}`
                                : N === shareTypes.CHARACTER
                                  ? `/characters/${e.id}`
                                  : N === shareTypes.ARTIFACT
                                    ? `/artifacts/${e.id}`
                                    : `/plugins/${e.id}`
                            }
                            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400"
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Trans id="LuXP9q" />
                          </a>
                        </div>
                        <div className="relative">
                          {f === e.id && (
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
                              f === e.id ? "opacity-0" : "",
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
      ) : r || u ? (
        u ? null : (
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
