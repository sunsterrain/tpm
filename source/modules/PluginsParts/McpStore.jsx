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
import { McpsStoreSelectMultipleButton } from "../components/buttons/McpsStoreSelectMultipleButton.jsx";
import { SubtleTextButton } from "../components/buttons/TextButtons.jsx";
import { ResponsiveCardGrid } from "../components/layout/Grid.jsx";
import { McpsStoreItem } from "../components/layout/McpsStoreItem.jsx";
import { McpsStoreItemInstallButton } from "../components/buttons/McpsStoreItemInstallButton.jsx";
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
  let { _: _10 } = useLingui(),
    [text, setText] = React.useState(""),
    value = searchQuery ?? text,
    [state, setState] = React.useState(null),
    [isDisabled, setIsDisabled] = React.useState(false),
    [_, callback] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [items, setItems] = React.useState([]),
    [flag3, setFlag3] = React.useState(false),
    items2 = React.useMemo(
      () =>
        McpIntegrationCatalog.filter((item) => {
          if ("" === value) return true;
          let lowerCased = value.toLowerCase();
          return (
            (item.name || "").toLowerCase().includes(lowerCased) ||
            (item.oneLiner || "").toLowerCase().includes(lowerCased) ||
            (item.description || "").toLowerCase().includes(lowerCased)
          );
        }),
      [value],
    );
  React.useEffect(() => {
    callback(false);
    setFlag(false);
  }, [state]);
  let callback2 = async (items3, value2) => {
      setIsDisabled(true);
      try {
        await onAddConnections(
          items3.map((item) => ({
            url: item.url,
            name: item.name,
            description: item.description || void 0,
            iconURL: getPluginIconUrl(item) || void 0,
            createdAt: new Date(),
          })),
          value2,
        );
      } catch (error) {
        console.error("Error creating MCP connection:", error);
        toast.error(
          error.message ||
            _10({
              id: "G1kxnu",
            }),
        );
      }
      setIsDisabled(false);
    },
    callback3 = (value2) =>
      callback2([value2], {
        openSettings: true,
      }),
    mapped = items2.map((item) => item.url),
    isChecked =
      mapped.length > 0 && mapped.every((item) => items.includes(item)),
    value3 = (
      <McpsStoreSelectMultipleButton
        type="button"
        onClick={() => setFlag2(true)}
        data-tooltip-id="global"
        data-tooltip-content={_10({
          id: "xwI_lX",
        })}
        aria-label={_10({
          id: "xwI_lX",
        })}
      >
        <ChecklistIcon className="w-5 h-5" />
      </McpsStoreSelectMultipleButton>
    ),
    value4 = hideAddButton ? null : (
      <ThemedButton
        data-element-id="mcps-store-add-button"
        onClick={() => setFlag3(true)}
        className="sm:w-fit w-full max-w-sm whitespace-nowrap"
      >
        <PlusIcon className="w-4 h-4 shrink-0" />
        <span>
          <Trans id="wIoM8K" />
        </span>
      </ThemedButton>
    );
  if (flag3)
    return (
      <div className="flex flex-col h-full min-h-0">
        <LeadingHiddenView leading={headerLeading} />
        <div className="flex items-center gap-2 text-base shrink-0 pb-4">
          <SubtleTextButton
            data-element-id="mcps-store-new-breadcrumb-button"
            onClick={() => {
              setFlag3(false);
            }}
          >
            <Trans id="-45XiS" />
          </SubtleTextButton>
          <span className="text-slate-600 dark:text-slate-400">/</span>
          <p className="text-slate-900 font-semibold dark:text-white">
            <Trans id="dn-x7E" />
          </p>
        </div>
        <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 custom-scrollbar">
          <McpConnectionForm
            callbackURL={oauthCallbackURL}
            onClose={() => setFlag3(false)}
            onSubmit={async (event) => {
              await onAddConnections([event], {
                openSettings: true,
              });
              setFlag3(false);
            }}
          />
        </div>
      </div>
    );
  if (state) {
    let { name } = state,
      length = state.toolNames?.length || 0;
    return renderMcpsStoreDetailBreadcrumbButton({
      headerLeading,
      k: setState,
      onDetailChange,
      O: callback,
      w: state,
      F: callback3,
      y: isDisabled,
      S: setFlag,
      C: flag,
      name,
      oauthCallbackURL,
      f: _10,
      l: length,
      _,
    });
  }
  let length2 = items.length;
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
          placeholder={_10({
            id: "A1taO8",
          })}
          value={value}
          onChange={(event) => setText(event.target.value)}
          containerClassName={JoinClassNames(
            "flex-1 min-w-0 md:flex-initial",
            hideTitle ? "md:w-1/2" : "md:w-full",
          )}
        />
        {value3}
        {value4}
      </LeadingHiddenView>
      <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar flex flex-col gap-4">
        {flag2 ? (
          <div className="flex items-center gap-8">
            <LabeledCheckbox
              data-element-id="mcps-store-select-all-checkbox"
              checked={isChecked}
              onChange={() => {
                setItems((previousItems) => {
                  let filtered = previousItems.filter(
                    (previousItem) => !mapped.includes(previousItem),
                  );
                  return isChecked ? filtered : [...filtered, ...mapped];
                });
              }}
              label={_10({
                id: "wgNoIs",
              })}
            />
            <div className="flex items-center justify-center gap-2 whitespace-nowrap">
              <ThemedButton
                data-element-id="mcps-store-install-selected-button"
                onClick={() => {
                  callback2(
                    McpIntegrationCatalog.filter((item) =>
                      items.includes(item.url),
                    ),
                  );
                  setItems([]);
                  setFlag2(false);
                }}
                disabled={0 === items.length}
                theme="green"
              >
                <span>
                  <Trans
                    id="KRpGbc"
                    values={{
                      selectedCount: length2,
                    }}
                  />
                </span>
              </ThemedButton>
              <ThemedButton
                data-element-id="mcps-store-cancel-select-button"
                onClick={() => {
                  setItems([]);
                  setFlag2(false);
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
          {value && 0 === items2.length ? (
            <div className="text-center text-slate-500 dark:text-slate-400 py-10">
              <Trans
                id="RPBPwu"
                values={{
                  searchKeyword: value,
                }}
              />
            </div>
          ) : null}
          <ResponsiveCardGrid>
            {items2.map((item) => (
              <McpsStoreItem
                data-element-key={item.url}
                onClick={() => {
                  setState(item);
                  onDetailChange?.(true);
                }}
                key={item.url}
              >
                <div className="flex items-center justify-between overflow-hidden gap-4">
                  <div className="flex items-center justify-start gap-4 w-full">
                    <div className="flex-shrink-0">
                      {getPluginIconUrl(item) ? (
                        <img
                          src={getPluginIconUrl(item)}
                          alt={item.name}
                          className="w-10 h-10 rounded-lg object-contain"
                          onError={(event) => {
                            event.target.style.display = "none";
                          }}
                        />
                      ) : null}
                    </div>
                    <div className="w-full space-y-1">
                      <h3 className="font-semibold text-sm line-clamp-2">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                        {item.oneLiner}
                      </p>
                    </div>
                  </div>
                </div>
                {flag2 ? (
                  <div
                    data-element-id="mcps-store-item-select-panel"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <LabeledCheckbox
                      data-element-id="mcps-store-item-checkbox"
                      checked={items.includes(item.url)}
                      onChange={() => {
                        var url;
                        url = item.url;
                        return void setItems((previousItems) =>
                          previousItems.includes(url)
                            ? previousItems.filter(
                                (previousItem) => previousItem !== url,
                              )
                            : [...previousItems, url],
                        );
                      }}
                    />
                  </div>
                ) : (
                  <div>
                    <McpsStoreItemInstallButton
                      onClick={(event) => {
                        event.stopPropagation();
                        callback3(item);
                      }}
                      disabled={isDisabled}
                    >
                      <Trans id="TKQ7K-" />
                    </McpsStoreItemInstallButton>
                  </div>
                )}
              </McpsStoreItem>
            ))}
            {onAddNew && !flag2 ? (
              <PluginsView
                data-element-id="mcps-store-add-card-button"
                onClick={onAddNew}
                disabled={locked || isDisabled}
              >
                <Trans id="Flpsgt" />
              </PluginsView>
            ) : null}
          </ResponsiveCardGrid>
        </div>
      </div>
    </div>
  );
}
