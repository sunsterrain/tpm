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
  PopoverButton,
  PopoverPanel,
  Transition,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { Fragment, useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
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
          <PopoverButton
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
              "relative p-2 rounded-lg justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 aspect-square transition-colors",
            )}
          >
            <CenteredRow position="relative">
              <FunnelIcon className="w-5 h-5 flex-shrink-0" />
            </CenteredRow>
            {matches3 && (
              <span className="absolute bottom-2 end-2 w-2 h-2 rounded-full bg-orange-500" />
            )}
          </PopoverButton>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <PopoverPanel
              data-element-id="chat-filter-sort-menu"
              anchor="bottom end"
              className="antialiased [--anchor-padding:1rem] [--anchor-gap:4px] z-[60] w-[calc(100vw-2rem)] sm:w-[320px] p-2 ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none"
            >
              <Column
                data-element-id="chat-filter-sort-panel"
                className="text-slate-900 dark:text-white"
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
                                          <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                                            <span
                                              className="w-2.5 h-2.5 rounded-full"
                                              style={{
                                                backgroundColor: nameToHexColor(
                                                  item.name,
                                                ),
                                              }}
                                            />
                                          </span>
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
                    <div className="px-2 pt-1 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                      <Trans id="_HgF9q" /* Sort by */ />
                    </div>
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
                          <input
                            data-element-id="chat-filter-sort-option-input"
                            type="radio"
                            checked={chatSortOption.id === selectedOption2}
                            className="h-5 w-5 bg-slate-100 border-slate-400 text-blue-600 focus:ring-blue-600 cursor-pointer"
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
                <Row
                  pt="2"
                  borderTop
                  className="border-slate-200 dark:border-slate-700"
                  justify="end"
                  gap="1"
                >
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
            </PopoverPanel>
          </Transition>
        </>
      )}
    </Popover>
  );
};
