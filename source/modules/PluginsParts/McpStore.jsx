import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import { renderMcpsStoreDetailBreadcrumbButton } from "./McpStoreViews/McpsStoreDetailBreadcrumbButton.jsx";
import {
  getPluginIconUrl,
  LeadingHiddenView,
  SearchExpandButtonView,
  PluginsView,
} from "../Plugins.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import McpIntegrationCatalog from "../data/McpIntegrationCatalog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import { McpConnectionForm } from "./McpConnectionForm.jsx";
import "react/jsx-runtime";
export function McpStore({
  onAddConnections,
  oauthCallbackURL,
  hideTitle = false,
  hideAddButton = false,
  headerLeading,
  embedded = false,
  searchQuery,
  onDetailChange,
  onAddNew,
  locked = false,
}) {
  let { _: f } = useLingui(),
    [j, b] = React.useState(""),
    v = searchQuery ?? j,
    [w, k] = React.useState(null),
    [y, N] = React.useState(false),
    [_, O] = React.useState(false),
    [C, S] = React.useState(false),
    [P, T] = React.useState(false),
    [A, E] = React.useState([]),
    [U, D] = React.useState(false),
    M = React.useMemo(
      () =>
        McpIntegrationCatalog.filter((e) => {
          if ("" === v) return true;
          let t = v.toLowerCase();
          return (
            (e.name || "").toLowerCase().includes(t) ||
            (e.oneLiner || "").toLowerCase().includes(t) ||
            (e.description || "").toLowerCase().includes(t)
          );
        }),
      [v],
    );
  React.useEffect(() => {
    O(false);
    S(false);
  }, [w]);
  let R = async (t, s) => {
      N(true);
      try {
        await onAddConnections(
          t.map((e) => ({
            url: e.url,
            name: e.name,
            description: e.description || void 0,
            iconURL: getPluginIconUrl(e) || void 0,
            createdAt: new Date(),
          })),
          s,
        );
      } catch (error) {
        console.error("Error creating MCP connection:", error);
        toast.error(
          error.message ||
            f({
              id: "G1kxnu",
            }),
        );
      }
      N(false);
    },
    F = (e) =>
      R([e], {
        openSettings: true,
      }),
    z = M.map((e) => e.url),
    Y = z.length > 0 && z.every((e) => A.includes(e)),
    H = (
      <button
        data-element-id="mcps-store-select-multiple-button"
        type="button"
        onClick={() => T(true)}
        className="h-10 aspect-square shrink-0 flex items-center justify-center rounded-xl text-slate-900 dark:text-white transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
        data-tooltip-id="global"
        data-tooltip-content={f({
          id: "xwI_lX",
        })}
        aria-label={f({
          id: "xwI_lX",
        })}
      >
        <ChecklistIcon className="w-5 h-5" />
      </button>
    ),
    K = hideAddButton ? null : (
      <ThemedButton
        data-element-id="mcps-store-add-button"
        onClick={() => D(true)}
        className="sm:w-fit w-full max-w-sm whitespace-nowrap"
      >
        <PlusIcon className="w-4 h-4 shrink-0" />
        <span>
          <Trans id="wIoM8K" />
        </span>
      </ThemedButton>
    );
  if (U)
    return (
      <div className="flex flex-col h-full min-h-0">
        <LeadingHiddenView leading={headerLeading} />
        <div className="flex items-center gap-2 text-base shrink-0 pb-4">
          <button
            data-element-id="mcps-store-new-breadcrumb-button"
            onClick={() => {
              D(false);
            }}
            className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:underline"
          >
            <Trans id="-45XiS" />
          </button>
          <span className="text-slate-600 dark:text-slate-400">/</span>
          <p className="text-slate-900 font-semibold dark:text-white">
            <Trans id="dn-x7E" />
          </p>
        </div>
        <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 custom-scrollbar">
          <McpConnectionForm
            callbackURL={oauthCallbackURL}
            onClose={() => D(false)}
            onSubmit={async (t) => {
              await onAddConnections([t], {
                openSettings: true,
              });
              D(false);
            }}
          />
        </div>
      </div>
    );
  if (w) {
    let { name } = w,
      l = w.toolNames?.length || 0;
    return renderMcpsStoreDetailBreadcrumbButton({
      headerLeading,
      k,
      onDetailChange,
      O,
      w,
      F,
      y,
      S,
      C,
      name,
      oauthCallbackURL,
      f,
      l,
      _,
    });
  }
  let J = A.length;
  return (
    <div
      className={JoinClassNames(
        "flex flex-col",
        embedded ? "" : "h-full min-h-0",
      )}
    >
      <LeadingHiddenView
        hidden={embedded}
        title={hideTitle ? null : <Trans id="-45XiS" />}
        leading={headerLeading}
      >
        <SearchExpandButtonView
          data-element-id="mcps-store-search-input"
          type="search"
          placeholder={f({
            id: "A1taO8",
          })}
          value={v}
          onChange={(e) => b(e.target.value)}
          containerClassName={JoinClassNames(
            "flex-1 min-w-0 md:flex-initial",
            hideTitle ? "md:w-1/2" : "md:w-full",
          )}
        />
        {H}
        {K}
      </LeadingHiddenView>
      <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar flex flex-col gap-4">
        {P ? (
          <div className="flex items-center gap-8">
            <LabeledCheckbox
              data-element-id="mcps-store-select-all-checkbox"
              checked={Y}
              onChange={() => {
                E((e) => {
                  let t = e.filter((e) => !z.includes(e));
                  return Y ? t : [...t, ...z];
                });
              }}
              label={f({
                id: "wgNoIs",
              })}
            />
            <div className="flex items-center justify-center gap-2 whitespace-nowrap">
              <ThemedButton
                data-element-id="mcps-store-install-selected-button"
                onClick={() => {
                  R(McpIntegrationCatalog.filter((e) => A.includes(e.url)));
                  E([]);
                  T(false);
                }}
                disabled={0 === A.length}
                theme="green"
              >
                <span>
                  <Trans
                    id="KRpGbc"
                    values={{
                      selectedCount: J,
                    }}
                  />
                </span>
              </ThemedButton>
              <ThemedButton
                data-element-id="mcps-store-cancel-select-button"
                onClick={() => {
                  E([]);
                  T(false);
                }}
                theme="white"
              >
                <span>
                  <Trans id="dEgA5A" />
                </span>
              </ThemedButton>
            </div>
          </div>
        ) : null}
        <div className="overflow-auto @container">
          {v && 0 === M.length ? (
            <div className="text-center text-slate-500 dark:text-slate-400 py-10">
              <Trans
                id="RPBPwu"
                values={{
                  searchKeyword: v,
                }}
              />
            </div>
          ) : null}
          <div className="grid grid-cols-1 gap-4 @[750px]:grid-cols-2 @[1000px]:grid-cols-3 @[1500px]:grid-cols-4">
            {M.map((e) => (
              <div
                data-element-id="mcps-store-item"
                data-element-key={e.url}
                className="w-full justify-between p-4 gap-2 flex items-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 group cursor-pointer"
                onClick={() => {
                  k(e);
                  onDetailChange?.(true);
                }}
                key={e.url}
              >
                <div className="flex items-center justify-between overflow-hidden gap-4">
                  <div className="flex items-center justify-start gap-4 w-full">
                    <div className="flex-shrink-0">
                      {getPluginIconUrl(e) ? (
                        <img
                          src={getPluginIconUrl(e)}
                          alt={e.name}
                          className="w-10 h-10 rounded-lg object-contain"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      ) : null}
                    </div>
                    <div className="w-full space-y-1">
                      <h3 className="font-semibold text-sm line-clamp-2">
                        {e.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                        {e.oneLiner}
                      </p>
                    </div>
                  </div>
                </div>
                {P ? (
                  <div
                    data-element-id="mcps-store-item-select-panel"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <LabeledCheckbox
                      data-element-id="mcps-store-item-checkbox"
                      checked={A.includes(e.url)}
                      onChange={() => {
                        var t;
                        t = e.url;
                        return void E((e) =>
                          e.includes(t) ? e.filter((e) => e !== t) : [...e, t],
                        );
                      }}
                    />
                  </div>
                ) : (
                  <div>
                    <button
                      data-element-id="mcps-store-item-install-button"
                      onClick={(t) => {
                        t.stopPropagation();
                        F(e);
                      }}
                      disabled={y}
                      className="hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 border-slate-400 dark:border-slate-600 px-3 h-9 text-sm font-semibold flex items-center justify-center gap-2 border rounded-lg whitespace-nowrap"
                    >
                      <Trans id="TKQ7K-" />
                    </button>
                  </div>
                )}
              </div>
            ))}
            {onAddNew && !P ? (
              <PluginsView
                data-element-id="mcps-store-add-card-button"
                onClick={onAddNew}
                disabled={locked || y}
              >
                <Trans id="Flpsgt" />
              </PluginsView>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
