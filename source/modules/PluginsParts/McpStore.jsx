import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import { McpsStoreDetailBreadcrumbButton } from "./McpStoreViews/McpsStoreDetailBreadcrumbButton.jsx";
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
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { EmptyStateText } from "../components/common/EmptyStateText.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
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
          if (value === "") return true;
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
            description: item.description || undefined,
            iconURL: getPluginIconUrl(item) || undefined,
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
      <Button
        data-element-id="mcps-store-select-multiple-button"
        type="button"
        onClick={() => setFlag2(true)}
        variant="menu"
        rounded="xl"
        layout="rowCenter"
        transition="colors"
        box="square"
        noShrink
        className="h-10"
        data-tooltip-id="global"
        data-tooltip-content={_10({
          id: "xwI_lX",
        })}
        aria-label={_10({
          id: "xwI_lX",
        })}
      >
        <ChecklistIcon className="w-5 h-5" />
      </Button>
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
      <Stack layout="column" fullHeight minHeightZero>
        <LeadingHiddenView leading={headerLeading} />
        <Stack
          layout="row"
          align="center"
          gap="2"
          textSize="base"
          noShrink
          pb="4"
        >
          <Button
            data-element-id="mcps-store-new-breadcrumb-button"
            onClick={() => {
              setFlag3(false);
            }}
            variant="linkMuted"
          >
            <Trans id="-45XiS" />
          </Button>
          <Text tone="body">/</Text>
          <Text as="p" tone="strong" weight="semibold">
            <Trans id="dn-x7E" />
          </Text>
        </Stack>
        <Stack
          grow
          overflow="yAuto"
          className="overflow-x-hidden"
          minHeightZero
          scrollbar
        >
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
        </Stack>
      </Stack>
    );
  if (state) {
    let { name } = state,
      length = state.toolNames?.length || 0;
    return (
      <McpsStoreDetailBreadcrumbButton
        headerLeading={headerLeading}
        k={setState}
        onDetailChange={onDetailChange}
        O={callback}
        w={state}
        F={callback3}
        y={isDisabled}
        S={setFlag}
        C={flag}
        name={name}
        oauthCallbackURL={oauthCallbackURL}
        f={_10}
        l={length}
        _={_}
      />
    );
  }
  let length2 = items.length;
  return (
    <Stack
      layout="column"
      className={JoinClassNames(embedded ? "" : "h-full min-h-0")}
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
      <Stack
        grow
        overflow="yAuto"
        minHeightZero
        scrollbar
        layout="column"
        gap="4"
      >
        {flag2 ? (
          <Stack layout="row" align="center" gap="8">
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
            <Stack
              layout="row"
              align="center"
              justify="center"
              gap="2"
              className="whitespace-nowrap"
            >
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
                disabled={items.length === 0}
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
            </Stack>
          </Stack>
        ) : null}
        <ContainerBox overflow="auto">
          {value && items2.length === 0 ? (
            <EmptyStateText>
              <Trans
                id="RPBPwu"
                values={{
                  searchKeyword: value,
                }}
              />
            </EmptyStateText>
          ) : null}
          <ResponsiveGrid
            columns={{
              base: 1,
              "@750": 2,
              "@1000": 3,
              "@1500": 4,
            }}
            gap={4}
          >
            {items2.map((item) => (
              <Stack
                data-element-id="mcps-store-item"
                data-element-key={item.url}
                fullWidth
                justify="between"
                padding="4"
                gap="2"
                layout="row"
                align="center"
                rounded="xl"
                bordered
                className="border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20"
                group
                cursor="pointer"
                onClick={() => {
                  setState(item);
                  onDetailChange?.(true);
                }}
                key={item.url}
              >
                <Stack
                  layout="row"
                  align="center"
                  justify="between"
                  overflow="hidden"
                  gap="4"
                >
                  <Stack
                    layout="row"
                    align="center"
                    justify="start"
                    gap="4"
                    fullWidth
                  >
                    <Stack shrinkNone>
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
                    </Stack>
                    <Stack fullWidth space="1">
                      <Text
                        as="h3"
                        weight="semibold"
                        scale="sm"
                        className="line-clamp-2"
                      >
                        {item.name}
                      </Text>
                      <Text
                        as="p"
                        scale="xs"
                        tone="soft"
                        className="line-clamp-2"
                      >
                        {item.oneLiner}
                      </Text>
                    </Stack>
                  </Stack>
                </Stack>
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
                    <Button
                      data-element-id="mcps-store-item-install-button"
                      onClick={(event) => {
                        event.stopPropagation();
                        callback3(item);
                      }}
                      disabled={isDisabled}
                      mutedWhenDisabled
                      rounded="lg"
                      weight="semibold"
                      layout="rowCenter"
                      gap="2"
                      scale="sm"
                      padding="narrow"
                      wrap="nowrap"
                      border
                      className="hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 border-slate-400 dark:border-slate-600 h-9"
                    >
                      <Trans id="TKQ7K-" />
                    </Button>
                  </div>
                )}
              </Stack>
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
          </ResponsiveGrid>
        </ContainerBox>
      </Stack>
    </Stack>
  );
}
