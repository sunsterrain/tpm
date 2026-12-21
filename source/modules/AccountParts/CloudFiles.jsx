import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { renderCloudFilesClearSelectionButton } from "./CloudFilesViews/CloudFilesClearSelectionButton.jsx";
import { renderCloudFilesSelectAllCheckbox } from "./CloudFilesViews/CloudFilesSelectAllCheckbox.jsx";
import { defaultCloudFilesSection, es } from "../Account.jsx";
import {
  DATA_TYPE_LABELS,
  resourceTypes,
  getApiOrigin,
  DATA_TYPE_LABEL_MESSAGES,
  joinClassNames,
  RESOURCE_TYPE_LABEL_MESSAGES,
} from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import "react/jsx-runtime";
import "lodash/range";
export function CloudFiles({ dataType, onBackButtonClicked }) {
  let { scheduleSync, syncStats } = useSession(),
    { i18n } = useLingui(),
    x = new Intl.NumberFormat(i18n.locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      useGrouping: false,
    }),
    m = useServerHostConfig(),
    [h, f] = React.useState(false),
    [p, b] = React.useState(null),
    [g, j] = React.useState(null),
    [y, w] = React.useState(null),
    [C, O] = React.useState({}),
    [S, _] = React.useState({
      sortBy: "syncedAt",
      order: "desc",
    }),
    [L, A] = React.useState(0),
    [E, R] = React.useState(0),
    [T, I] = React.useState(0),
    [P, B] = React.useState(null),
    [H, G] = React.useState([]),
    [ei, er] = React.useState(defaultCloudFilesSection),
    en = React.useRef({}),
    [ed, eo] = React.useState(false),
    [ec, eu] = React.useState(""),
    [ex, em] = React.useState(false),
    [eh, ef] = React.useState(false),
    ep = `delete all ${DATA_TYPE_LABELS[dataType]?.toLowerCase()}`,
    eb = dataType === resourceTypes.RECENTLY_DELETED;
  React.useEffect(() => {
    (async () => {
      ef(true);
      await eO({
        selectedType: dataType,
        selectedDeletedType: ei,
      });
      ef(false);
    })();
  }, []);
  React.useEffect(() => {
    if (!eb) {
      en.current = {};
      er(defaultCloudFilesSection);
    }
  }, [eb]);
  let eg = (e = true) => {
      O(
        H.reduce(
          (t, s) => ({
            ...t,
            [s.id]: e,
          }),
          {},
        ),
      );
    },
    ej = (e) => {
      O({
        ...C,
        [e]: !C[e],
      });
    },
    ev = async (t) => {
      let s;
      f(true);
      _(
        (s =
          S?.sortBy === t
            ? {
                sortBy: t,
                order: "asc" === S.order ? "desc" : "asc",
              }
            : {
                sortBy: t,
                order: "asc",
              }),
      );
      A(0);
      await eO({
        sort: s,
        page: 0,
        selectedType: dataType,
        selectedDeletedType: ei,
      });
      f(false);
    },
    ey = async (t) => {
      f(true);
      A(t);
      O({});
      eo(false);
      await eO({
        page: t,
        selectedType: dataType,
        selectedDeletedType: ei,
      });
      f(false);
    },
    ew = async (t) => {
      f(true);
      B(null);
      try {
        if (
          !(
            await fetch(getApiOrigin(m?.orgURL) + "/api/cloud/storage/delete", {
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
              },
              method: "POST",
              body: JSON.stringify({
                ids: t.map((e) => e.id),
                type: dataType,
              }),
            })
          ).ok
        )
          return void B(i18n._(es));
        scheduleSync();
        eO({
          selectedType: dataType,
        });
        toast.success(
          CoreI18n._({
            id: "uNTuV6",
          }),
        );
      } catch (error) {
        B(i18n._(es));
        console.error(error);
      } finally {
        f(false);
        O({});
        b(null);
      }
    },
    ek = async () => {
      f(true);
      B(null);
      em(true);
      try {
        if (
          !(
            await fetch(getApiOrigin(m?.orgURL) + "/api/cloud/storage/delete", {
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
              },
              method: "POST",
              body: JSON.stringify({
                isDeleteAll: true,
                type: dataType,
              }),
            })
          ).ok
        )
          return void B(i18n._(es));
        scheduleSync();
        A(0);
        await eO({
          selectedType: dataType,
          page: 0,
        });
        toast.success(
          CoreI18n._({
            id: "uNTuV6",
          }),
        );
      } catch (error) {
        B(i18n._(es));
        console.error(error);
      } finally {
        f(false);
        em(false);
        eo(false);
        O({});
      }
    },
    eN = async (t) => {
      f(true);
      B(null);
      try {
        if (
          !(
            await fetch(
              getApiOrigin(m?.orgURL) + "/api/cloud/storage/restore",
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization:
                    "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                },
                method: "POST",
                body: JSON.stringify({
                  ids: t.map((e) => e.id),
                  type: ei,
                }),
              },
            )
          ).ok
        )
          return void B(i18n._(es));
        scheduleSync();
        let s = await eO({
          selectedType: dataType,
          selectedDeletedType: ei,
        });
        if (!s.items?.length && L > 0) {
          A(L - 1);
          await eO({
            page: L - 1,
            selectedType: dataType,
            selectedDeletedType: ei,
          });
        }
        toast.success(
          CoreI18n._({
            id: "wg0w_G",
          }),
        );
      } catch (error) {
        B(i18n._(es));
        console.error(error);
      } finally {
        f(false);
        O({});
      }
    },
    eC = async (t) => {
      f(true);
      B(null);
      try {
        if (
          !(
            await fetch(
              getApiOrigin(m?.orgURL) + "/api/cloud/storage/permanent-delete",
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization:
                    "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                },
                method: "POST",
                body: JSON.stringify({
                  ids: t.map((e) => e.id),
                  type: ei,
                }),
              },
            )
          ).ok
        )
          return void B(i18n._(es));
        scheduleSync();
        let s = await eO({
          selectedType: dataType,
          selectedDeletedType: ei,
        });
        if (!s.items?.length && L > 0) {
          A(L - 1);
          await eO({
            page: L - 1,
            selectedType: dataType,
            selectedDeletedType: ei,
          });
        }
        toast.success(
          CoreI18n._({
            id: "WUFbV_",
          }),
        );
      } catch (error) {
        B(i18n._(es));
        console.error(error);
      } finally {
        f(false);
        O({});
        j(null);
      }
    };
  function eO(t = {}) {
    return eS({
      page: t.page ?? L,
      sort: t.sort ?? S,
      selectedType: t.selectedType ?? dataType,
      selectedDeletedType: t.selectedDeletedType ?? ei,
    });
  }
  let eS = async ({ page, sort, selectedType, selectedDeletedType }) => {
      try {
        B(null);
        let l = await fetch(getApiOrigin(m?.orgURL) + "/api/cloud/storage", {
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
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
        });
        if (!l.ok) throw Error("Error on getting storage data");
        let i = await l.json();
        G(i.items);
        R(i.count);
        I(i.totalSize);
        selectedType === resourceTypes.RECENTLY_DELETED &&
          (({
            deletedType,
            files,
            totalResult,
            totalSize,
            page: l,
            sort: i,
          }) => {
            en.current[deletedType] = {
              files,
              totalResult,
              totalSize,
              page: l,
              sort: i,
            };
          })({
            deletedType: selectedDeletedType,
            files: i.items,
            totalResult: i.count,
            totalSize: i.totalSize,
            page,
            sort,
          });
        return i;
      } catch (error) {
        B(i18n._(es));
        console.error("Error on getting storage data", error);
      } finally {
        O({});
      }
    },
    e_ = async (e) => {
      if (e === ei) return;
      er(e);
      O({});
      let t = en.current[e];
      if (t) {
        G(t.files);
        R(t.totalResult);
        I(t.totalSize);
        A(t.page);
        _(t.sort);
        return;
      }
      A(0);
      _({
        sortBy: "deletedAt",
        order: "desc",
      });
      G([]);
      R(0);
      I(0);
      ef(true);
      await eO({
        page: 0,
        sort: {
          sortBy: "deletedAt",
          order: "desc",
        },
        selectedDeletedType: e,
      });
      ef(false);
    },
    eL = Object.values(C).filter(Boolean).length,
    eA = H.length > 0 && eL === H.length && !eb;
  React.useEffect(() => {
    !eA && ed && eo(false);
  }, [eA, ed]);
  React.useEffect(() => {
    ed || eu("");
  }, [ed]);
  let eE = Math.ceil(E / 50) - 1;
  return (
    <div className="@container flex flex-col gap-y-4 min-h-[450px]">
      <div className="flex flex-col gap-y-4">
        <button
          data-element-id="cloud-files-back-button"
          onClick={() => {
            onBackButtonClicked();
          }}
          className="font-medium hover:text-blue-700 dark:hover:text-blue-400 flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400"
        >
          <ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
          <Trans id="h4ON-K" />
        </button>
        <h3 className="text-xl font-bold">
          {i18n._(DATA_TYPE_LABEL_MESSAGES[dataType])}
        </h3>
      </div>
      {P && <p className="text-sm text-red-500">{P}</p>}
      {ed ? (
        <div
          className={joinClassNames(
            h || ex ? "opacity-70" : "",
            "border border-yellow-400 dark:border-yellow-400/60 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl",
          )}
        >
          <div className="flex items-start gap-3">
            <WarningTriangleIcon
              className="h-5 w-5 text-yellow-500 shrink-0"
              aria-hidden="true"
            />
            <div className="text-sm text-yellow-700 dark:text-yellow-300 space-y-3">
              <p>
                <Trans
                  id="GVmPdt"
                  values={{
                    0: i18n._(RESOURCE_TYPE_LABEL_MESSAGES[dataType]),
                  }}
                />
              </p>
              <div className="space-y-1">
                <p>
                  <Trans
                    id="hUL_8-"
                    values={{
                      deleteAllConfirmPhrase: ep,
                    }}
                    components={{
                      0: <b />,
                    }}
                  />
                </p>
                <input
                  data-element-id="cloud-files-delete-all-confirm-input"
                  type="text"
                  className="sm:text-sm text-base border border-slate-300 dark:border-white/30 py-2.5 disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 px-3 grow sm:min-w-[300px] h-full rounded-lg"
                  value={ec}
                  onChange={(e) => eu(e.target.value)}
                  disabled={h || ex}
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  data-element-id="cloud-files-delete-all-confirm-button"
                  type="button"
                  className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-red-600 text-white justify-center items-center inline-flex focus-visible:outline-red-600 focus-visible:outline-offset-2 overflow-hidden relative"
                  onClick={() => ek()}
                  disabled={h || ex || ec.trim().toLowerCase() !== ep}
                >
                  <span className={joinClassNames(ex ? "opacity-0" : "")}>
                    <Trans id="XHovrD" />
                  </span>
                  {ex ? (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <LoadingSpinner />
                    </div>
                  ) : null}
                </button>
                <button
                  data-element-id="cloud-files-delete-all-cancel-button"
                  type="button"
                  className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 dark:bg-white dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75 active:bg-slate-900/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-slate-900 text-white justify-center items-center inline-flex focus-visible:outline-slate-900 focus-visible:outline-offset-2 overflow-hidden relative"
                  onClick={() => {
                    eo(false);
                    eu("");
                  }}
                  disabled={h || ex}
                >
                  <Trans id="dEgA5A" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {eb ? (
        <div className="flex flex-row gap-2 overflow-x-auto custom-scrollbar pb-2">
          {[
            {
              label: <Trans id="8Q-lLG" />,
              value: "chat",
            },
            {
              label: <Trans id="uHkL3b" />,
              value: "agent",
            },
            {
              label: <Trans id="Qmr3jO" />,
              value: "prompt",
            },
            {
              label: <Trans id="ohUJJM" />,
              value: "plugin",
            },
            {
              label: <Trans id="HSh8u_" />,
              value: "folder",
            },
          ].map((e) => (
            <div
              data-element-id="cloud-files-type-tab"
              data-element-key={e.value}
              className={joinClassNames(
                "relative flex items-center transition-all rounded-xl flex-shrink-0",
                ei === e.value
                  ? "bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white"
                  : "hover:bg-slate-900/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
              )}
              key={e.value}
            >
              <button
                data-element-id="cloud-files-type-button"
                onClick={() => e_(e.value)}
                className="p-2 flex-1 flex items-center gap-2 whitespace-nowrap outline-none text-sm font-medium disabled:pointer-events-none"
                disabled={eh}
              >
                {e.label}
              </button>
            </div>
          ))}
        </div>
      ) : null}
      {E > 0 && !eh ? (
        <div className="flex flex-col gap-y-4">
          {renderCloudFilesClearSelectionButton({
            eb,
            eL,
            T,
            syncStats,
            x,
            E,
            eg,
            eC,
            H,
            C,
            h,
            g,
            y,
            eN,
            ew,
            p,
            eA,
            ex,
            eo,
          })}
          {dataType === resourceTypes.BLOB ? (
            <div className="w-full text-slate-700 dark:text-slate-300 p-3 bg-slate-100 dark:bg-slate-800 rounded-lg flex gap-2 text-xs">
              <InfoCircleIcon className="w-5 h-5 flex-shrink-0 text-slate-500" />
              <span>
                <Trans id="n4yjgM" />
              </span>
            </div>
          ) : null}
          {renderCloudFilesSelectAllCheckbox({
            h,
            eL,
            H,
            eg,
            dataType,
            ev,
            S,
            eb,
            C,
            ej,
            g,
            j,
            eC,
            y,
            w,
            eN,
            p,
            b,
            ew,
            L,
            E,
            ey,
            eE,
          })}
        </div>
      ) : eh || P ? (
        P ? null : (
          <div className="pt-8 pb-8 flex items-center justify-center">
            <LoadingSpinner />
          </div>
        )
      ) : (
        <div className="pb-8 pt-8 text-center text-slate-600 dark:text-slate-400">
          <Trans id="Ev2r9A" />
        </div>
      )}
    </div>
  );
}
