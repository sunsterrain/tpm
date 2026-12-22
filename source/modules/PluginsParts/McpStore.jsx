import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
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
import { useEffect, useMemo, useState } from "react";
import { McpConnectionForm } from "./McpConnectionForm.jsx";
import { Button } from "../components/ui/Button.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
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
  const { _: _10 } = useLingui();
  const [text, setText] = useState("");
  const searchKeyword = searchQuery ?? text;
  const [state, setState] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const [_, callback] = useState(false);
  const [flag, setFlag] = useState(false);
  const [showRow, setFlag2] = useState(false);
  const [items, setItems] = useState([]);
  const [flag3, setFlag3] = useState(false);
  const items2 = useMemo(
    () =>
      McpIntegrationCatalog.filter((item) => {
        if (searchKeyword === "") return true;
        const lowerCased = searchKeyword.toLowerCase();
        return (
          (item.name || "").toLowerCase().includes(lowerCased) ||
          (item.oneLiner || "").toLowerCase().includes(lowerCased) ||
          (item.description || "").toLowerCase().includes(lowerCased)
        );
      }),
    [searchKeyword],
  );
  useEffect(() => {
    callback(false);
    setFlag(false);
  }, [state]);
  const handleAddConnections = async (items3, value2) => {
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
            id: "G1kxnu" /* Failed to create MCP connection */,
          }),
      );
    }
    setIsDisabled(false);
  };
  const handleAddConnections2 = (value2) =>
    handleAddConnections([value2], {
      openSettings: true,
    });
  const mapped = items2.map((item) => item.url);
  const isChecked =
    mapped.length > 0 && mapped.every((item) => items.includes(item));
  const buttonNode = (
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
        id: "xwI_lX" /* Select multiple */,
      })}
      aria-label={_10({
        id: "xwI_lX" /* Select multiple */,
      })}
    >
      <ChecklistIcon className="w-5 h-5" />
    </Button>
  );
  const themedButtonNode = hideAddButton ? null : (
    <ThemedButton
      data-element-id="mcps-store-add-button"
      onClick={() => setFlag3(true)}
      className="sm:w-fit w-full max-w-sm whitespace-nowrap"
    >
      <PlusIcon className="w-4 h-4 shrink-0" />
      <span>
        <Trans id="wIoM8K" /* Add MCP */ />
      </span>
    </ThemedButton>
  );
  if (flag3)
    return (
      <Column fullHeight minHeightZero>
        <LeadingHiddenView leading={headerLeading} />
        <Row gap="2" textSize="base" noShrink pb="4">
          <LinkButton
            data-element-id="mcps-store-new-breadcrumb-button"
            onClick={() => {
              setFlag3(false);
            }}
            variant="linkMuted"
          >
            <Trans id="-45XiS" /* MCPs */ />
          </LinkButton>
          <Text tone="body">/</Text>
          <Paragraph tone="strong" weight="semibold">
            <Trans id="dn-x7E" /* Add URL */ />
          </Paragraph>
        </Row>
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
      </Column>
    );
  if (state) {
    const { name } = state;
    const length = state.toolNames?.length || 0;
    return (
      <McpsStoreDetailBreadcrumbButton
        headerLeading={headerLeading}
        setState={setState}
        onDetailChange={onDetailChange}
        O10={callback}
        w={state}
        handleAddConnections={handleAddConnections2}
        y={isDisabled}
        setFlag={setFlag}
        C10={flag}
        name={name}
        oauthCallbackURL={oauthCallbackURL}
        callback2={_10}
        length={length}
        _={_}
      />
    );
  }
  const length = items.length;
  return (
    <Column className={joinClassNames(embedded ? "" : "h-full min-h-0")}>
      <LeadingHiddenView
        hidden={embedded}
        title={hideTitle ? null : <Trans id="-45XiS" /* MCPs */ />}
        leading={headerLeading}
      >
        <SearchExpandButtonView
          data-element-id="mcps-store-search-input"
          type="search"
          placeholder={_10({
            id: "A1taO8" /* Search */,
          })}
          value={searchKeyword}
          onChange={(event) => setText(event.target.value)}
          containerClassName={joinClassNames(
            "flex-1 min-w-0 md:flex-initial",
            hideTitle ? "md:w-1/2" : "md:w-full",
          )}
        />
        {buttonNode}
        {themedButtonNode}
      </LeadingHiddenView>
      <Column grow overflow="yAuto" minHeightZero scrollbar gap="4">
        {showRow ? (
          <Row gap="8">
            <LabeledCheckbox
              data-element-id="mcps-store-select-all-checkbox"
              checked={isChecked}
              onChange={() => {
                setItems((previousItems) => {
                  const filtered = previousItems.filter(
                    (previousItem) => !mapped.includes(previousItem),
                  );
                  return isChecked ? filtered : [...filtered, ...mapped];
                });
              }}
              label={_10({
                id: "wgNoIs" /* Select all */,
              })}
            />
            <CenteredRow gap="2" className="whitespace-nowrap">
              <ThemedButton
                data-element-id="mcps-store-install-selected-button"
                onClick={() => {
                  handleAddConnections(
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
                    /* Install ({selectedCount}) */ values={{
                      selectedCount: length,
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
                  <Trans id="dEgA5A" /* Cancel */ />
                </span>
              </ThemedButton>
            </CenteredRow>
          </Row>
        ) : null}
        <ContainerBox overflow="auto">
          {searchKeyword && items2.length === 0 ? (
            <EmptyStateText>
              <Trans
                id="RPBPwu"
                /* No MCPs found for "{searchKeyword}" */ values={{
                  searchKeyword,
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
              <SplitRow
                data-element-id="mcps-store-item"
                data-element-key={item.url}
                fullWidth
                padding="4"
                gap="2"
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
                <SplitRow overflow="hidden" gap="4">
                  <Row justify="start" gap="4" fullWidth>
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
                      <Heading
                        level={3}
                        weight="semibold"
                        scale="sm"
                        className="line-clamp-2"
                      >
                        {item.name}
                      </Heading>
                      <Paragraph
                        scale="xs"
                        tone="soft"
                        className="line-clamp-2"
                      >
                        {item.oneLiner}
                      </Paragraph>
                    </Stack>
                  </Row>
                </SplitRow>
                {showRow ? (
                  <div
                    data-element-id="mcps-store-item-select-panel"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <LabeledCheckbox
                      data-element-id="mcps-store-item-checkbox"
                      checked={items.includes(item.url)}
                      onChange={() => {
                        let url;
                        url = item.url;
                        setItems((previousItems) =>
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
                        handleAddConnections2(item);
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
                      <Trans id="TKQ7K-" /* Install */ />
                    </Button>
                  </div>
                )}
              </SplitRow>
            ))}
            {onAddNew && !showRow ? (
              <PluginsView
                data-element-id="mcps-store-add-card-button"
                onClick={onAddNew}
                disabled={locked || isDisabled}
              >
                <Trans id="Flpsgt" /* Connect new MCP server */ />
              </PluginsView>
            ) : null}
          </ResponsiveGrid>
        </ContainerBox>
      </Column>
    </Column>
  );
}
