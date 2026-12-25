import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { TabBar } from "../ui/TabBar.jsx";
import {
  useChatUniqeTags,
  SORT_RECENT_FIRST,
  FunnelIcon,
  chatFilterSectionHeaderClasses,
  chatFilterRowClasses,
  chatSortOptions,
  chatFilterButtonClasses,
} from "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { nameToHexColor } from "../ChatUtilities.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import {
  Popover,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Field } from "../components/ui/Field.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
import { PopoverCard } from "../components/ui/PopoverCard.jsx";
import { PopoverTrigger } from "../components/ui/PopoverTrigger.jsx";
export const ChatFilterSort = ({
  tags = [],
  setTags,
  models = [],
  selectedModelIDs = [],
  setSelectedModelIDs,
  selectedOption,
  setSelectedOption,
}) => {
  const [chatUniqeTags] = useChatUniqeTags([]);
  const { i18n } = useLingui();
  const [id, setId] = useState("filter");
  const [tags2, setTags2] = useState(tags);
  const [elevenAPIKey, setElevenAPIKey] = useState("");
  const [selectedModelIDs2, setSelectedModelIDs2] = useState(selectedModelIDs);
  const [selectedOption2, setSelectedOption2] = useState(selectedOption);
  const lowerCased = useDebouncedValue(elevenAPIKey, 500).toLowerCase();
  const items = useMemo(
    () =>
      chatUniqeTags.filter((chatUniqeTag) =>
        chatUniqeTag.name.toLowerCase().includes(lowerCased),
      ),
    [lowerCased, chatUniqeTags],
  );
  const getModels = useMemo(
    () =>
      models.filter((model) => model.title.toLowerCase().includes(lowerCased)),
    [lowerCased, models],
  );
  const matches = getModels.length > 0 || items.length > 0;
  const _ = tags.length > 0 || selectedModelIDs.length > 0;
  const matches2 = selectedOption !== SORT_RECENT_FIRST;
  const matches3 = _ || matches2;
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const tabList = [
    {
      id: "filter",
      label: CoreI18n._({
        id: "o7J4JM" /* Filter */,
      }),
    },
    {
      id: "sort",
      label: CoreI18n._({
        id: "f6Hub0" /* Sort */,
      }),
    },
  ];
  const found = tabList.find((tab) => tab.id === id);
  return (
    <Popover className="relative">
      {({ open, close }) => (
        <>
          <PopoverTrigger
            data-element-id="chat-filter-sort-button"
            onClick={() => {
              if (!open) {
                trackVercelEvent("sidebar-buttons", {
                  type: "filter-sort",
                });
              }
              setTags2(tags);
              setSelectedModelIDs2(selectedModelIDs);
              setSelectedOption2(selectedOption);
              setElevenAPIKey("");
            }}
            aria-label={CoreI18n._({
              id: "QrWSOW" /* Filter and sort chats */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={CoreI18n._({
              id: "QrWSOW" /* Filter and sort chats */,
            })}
            layout="inlineCenter"
            rounded="lg"
            transition="colors"
            padding="iconMd"
            box="square"
            cursor="default"
            position="relative"
            outlineColor="blue"
            className={joinClassNames(
              resolvedSidebarTheme === "always-dark"
                ? "text-white sm:hover:bg-white/20"
                : "text-slate-900 sm:hover:bg-slate-900/20 dark:text-white sm:dark:hover:bg-white/20",
              resolvedSidebarTheme === "always-dark"
                ? open
                  ? "bg-white/25"
                  : ""
                : open
                  ? "bg-slate-900/25 dark:bg-white/25"
                  : "",
            )}
          >
            <CenteredRow position="relative">
              <FunnelIcon className="w-5 h-5 flex-shrink-0" />
            </CenteredRow>
            {matches3 && (
              <Text
                box="2"
                rounded="full"
                position="absolute"
                fill="orange"
                className="bottom-2 end-2"
              />
            )}
          </PopoverTrigger>
          <PopTransition>
            <PopoverCard
              data-element-id="chat-filter-sort-menu"
              anchor="bottom end"
              surface="popup"
              rounded="xl"
              padding="2"
              anchorGap="4"
              layer="60"
              width="screen"
              smooth
              className="[--anchor-padding:1rem] sm:w-[320px]"
            >
              <Column
                data-element-id="chat-filter-sort-panel"
                tone="strong"
                gap="2"
              >
                <div className="-mx-2 -mt-2">
                  <TabBar
                    data-element-id="chat-filter-sort-tabs"
                    tabList={tabList}
                    selectedTab={found}
                    setSelectedTab={(selectedTab) => setId(selectedTab.id)}
                  />
                </div>
                {id === "filter" ? (
                  <Column gap="2">
                    <SearchInput
                      data-element-id="chat-filter-search-input"
                      placeholder={CoreI18n._({
                        id: "A1taO8" /* Search */,
                      })}
                      type="search"
                      autoComplete="off"
                      value={elevenAPIKey}
                      onChange={(event) => setElevenAPIKey(event.target.value)}
                    />
                    <Stack className="max-h-[260px]" overflow="yAuto" scrollbar>
                      {getModels.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open }) => (
                            <>
                              <DisclosureButton
                                data-element-id="chat-filter-models-toggle"
                                className={chatFilterSectionHeaderClasses}
                              >
                                <span>
                                  <Trans id="__nm2_" /* Models */ />
                                  {" ("}
                                  {getModels.length})
                                </span>
                                <ChevronDownIcon
                                  className={joinClassNames(
                                    "w-3.5 h-3.5 transition-transform",
                                    open ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel
                                data-element-id="chat-filter-models-list"
                                role="group"
                              >
                                {getModels.map((getModel) => {
                                  const isChecked = selectedModelIDs2.includes(
                                    getModel.id,
                                  );
                                  return (
                                    <LabeledCheckbox
                                      data-element-id="chat-filter-model-checkbox"
                                      data-element-key={getModel.id}
                                      checked={isChecked}
                                      label={
                                        <InlineRow gap="1.5" minZero>
                                          <ModelAndProviderIcons
                                            model={getModel.id}
                                            defaultURL={getModel.iconUrl}
                                            size="size4"
                                          />
                                          <Text truncate>{getModel.title}</Text>
                                        </InlineRow>
                                      }
                                      containerClassName={chatFilterRowClasses}
                                      labelClassName="min-w-0 truncate"
                                      onChange={() =>
                                        setSelectedModelIDs2((previousState) =>
                                          isChecked
                                            ? previousState.filter(
                                                (getModelID) =>
                                                  getModelID !== getModel.id,
                                              )
                                            : [...previousState, getModel.id],
                                        )
                                      }
                                      key={getModel.id}
                                    />
                                  );
                                })}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {items.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open }) => (
                            <>
                              <DisclosureButton
                                data-element-id="chat-filter-tags-toggle"
                                className={chatFilterSectionHeaderClasses}
                              >
                                <span>
                                  <Trans id="OYHzN1" /* Tags */ />
                                  {" ("}
                                  {items.length})
                                </span>
                                <ChevronDownIcon
                                  className={joinClassNames(
                                    "w-3.5 h-3.5 transition-transform",
                                    open ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel
                                data-element-id="chat-filter-tags-list"
                                role="group"
                              >
                                {items.map((item) => {
                                  const isChecked = !!tags2.find(
                                    (tag) => tag.name === item.name,
                                  );
                                  return (
                                    <LabeledCheckbox
                                      data-element-id="chat-filter-tag-checkbox"
                                      data-element-key={item.id}
                                      checked={isChecked}
                                      label={
                                        <InlineRow gap="1.5" minZero>
                                          <Text
                                            layout="row"
                                            box="4"
                                            justify="center"
                                            shrinkNone
                                          >
                                            <Text
                                              box="2.5"
                                              rounded="full"
                                              style={{
                                                backgroundColor: nameToHexColor(
                                                  item.name,
                                                ),
                                              }}
                                            />
                                          </Text>
                                          <Text truncate>{item.name}</Text>
                                        </InlineRow>
                                      }
                                      containerClassName={chatFilterRowClasses}
                                      labelClassName="min-w-0 truncate"
                                      onChange={() =>
                                        setTags2((previousState) =>
                                          isChecked
                                            ? previousState.filter(
                                                (tag) => tag.id !== item.id,
                                              )
                                            : [...previousState, item],
                                        )
                                      }
                                      key={item.id}
                                    />
                                  );
                                })}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {matches ? null : (
                        <Paragraph
                          scale="sm"
                          layout="center"
                          tone="body"
                          py="4"
                        >
                          <Trans id="AxPAXW" /* No results found */ />
                        </Paragraph>
                      )}
                    </Stack>
                  </Column>
                ) : null}
                {id === "sort" ? (
                  <Column gap="2">
                    <Box
                      tone="body"
                      caps
                      textSize="xs"
                      weight="semibold"
                      pt="1"
                      px="2"
                    >
                      <Trans id="_HgF9q" /* Sort by */ />
                    </Box>
                    <Stack
                      data-element-id="chat-filter-sort-options-list"
                      className="max-h-[200px]"
                      overflow="yAuto"
                      scrollbar
                    >
                      {chatSortOptions.map((chatSortOption) => (
                        <label
                          data-element-id="chat-filter-sort-option-item"
                          data-element-key={chatSortOption.id}
                          className={chatFilterRowClasses}
                          key={chatSortOption.id}
                        >
                          <Field
                            data-element-id="chat-filter-sort-option-input"
                            type="radio"
                            checked={chatSortOption.id === selectedOption2}
                            w="5"
                            fill="slatePlain"
                            focusRing="blueStrong"
                            className="h-5 border-slate-400 text-blue-600 cursor-pointer"
                            onChange={() =>
                              setSelectedOption2(chatSortOption.id)
                            }
                          />
                          <Text truncate weight="semibold">
                            {i18n._(chatSortOption.name)}
                          </Text>
                        </label>
                      ))}
                    </Stack>
                  </Column>
                ) : null}
                <Row pt="2" borderTop line="slate" justify="end" gap="1">
                  <ThemedButton
                    data-element-id="chat-filter-sort-reset-button"
                    theme="transparent"
                    className={joinClassNames(
                      chatFilterButtonClasses,
                      "me-auto",
                    )}
                    onClick={() => {
                      setTags2([]);
                      setSelectedModelIDs2([]);
                      setSelectedOption2(SORT_RECENT_FIRST);
                    }}
                  >
                    <Trans id="OfhWJH" /* Reset */ />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="chat-filter-sort-cancel-button"
                    theme="transparent"
                    className={chatFilterButtonClasses}
                    onClick={() => {
                      setTags2(tags);
                      setSelectedModelIDs2(selectedModelIDs);
                      setSelectedOption2(selectedOption);
                      setElevenAPIKey("");
                      close();
                    }}
                  >
                    <Trans id="dEgA5A" /* Cancel */ />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="chat-filter-sort-apply-button"
                    className={chatFilterButtonClasses}
                    onClick={() => {
                      setTags(tags2);
                      setSelectedModelIDs(selectedModelIDs2);
                      setSelectedOption(selectedOption2);
                      setElevenAPIKey("");
                      close();
                    }}
                  >
                    <Trans id="DB8zMK" /* Apply */ />
                  </ThemedButton>
                </Row>
              </Column>
            </PopoverCard>
          </PopTransition>
        </>
      )}
    </Popover>
  );
};
