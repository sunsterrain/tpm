import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { LabeledCheckbox } from "../../../shared/ui/LabeledCheckbox.jsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { SearchInput } from "../../../shared/ui/SearchInput.jsx";
import { TabBar } from "../../../shared/ui/TabBar.jsx";
import { SORT_RECENT_FIRST } from "./sortChatsBySelectedOption.js";
import { FunnelIcon } from "../../../shared/icons/FunnelIcon.jsx";
import { chatFilterSectionHeaderClasses } from "./chatFilterSectionHeaderClasses.js";
import { chatFilterRowClasses } from "./chatFilterRowClasses.js";
import { chatFilterButtonClasses } from "./chatFilterButtonClasses.js";
import { chatSortOptions } from "./chatSortOptions.js";
import { useChatUniqueTags } from "../history/chatListPreferences.js";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { nameToHexColor } from "../../../shared/utils/colors.js";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.js";
import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.js";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import {
  Popover,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { useMemo, useState } from "react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { IconPopoverTrigger } from "../../../shared/ui/buttons/IconPopoverTrigger.jsx";
import { SmallIconSlot } from "../../../shared/ui/text/SmallIconSlot.jsx";
import {
  ActiveFilterDot,
  ChatFilterSortMenu,
  ChatFilterSortOption,
  NoResultsFoundText,
  ResetRow,
  SortByCard,
} from "./ChatFilterSortElements.jsx";

export const ChatFilterSort = ({
  tags = [],
  setTags,
  models = [],
  selectedModelIDs = [],
  setSelectedModelIDs,
  selectedOption,
  setSelectedOption,
}) => {
  const [chatUniqeTags] = useChatUniqueTags([]);
  const { i18n } = useLingui();
  const [activeTabID, setActiveTabID] = useState("filter");
  const [draftTags, setDraftTags] = useState(tags);
  const [elevenAPIKey, setElevenAPIKey] = useState("");
  const [draftModelIDs, setDraftModelIDs] = useState(selectedModelIDs);
  const [draftSortOption, setDraftSortOption] = useState(selectedOption);
  const lowerCased = useDebouncedValue(elevenAPIKey, 500).toLowerCase();
  const filteredChatUniqeTags = useMemo(
    () =>
      chatUniqeTags.filter((chatUniqeTag) =>
        chatUniqeTag.name.toLowerCase().includes(lowerCased),
      ),
    [lowerCased, chatUniqeTags],
  );
  const filteredModels = useMemo(
    () =>
      models.filter((model) => model.title.toLowerCase().includes(lowerCased)),
    [lowerCased, models],
  );
  const hasFilterOptions =
    filteredModels.length > 0 || filteredChatUniqeTags.length > 0;
  const hasFilters = tags.length > 0 || selectedModelIDs.length > 0;
  const hasCustomSort = selectedOption !== SORT_RECENT_FIRST;
  const hasFiltersOrSort = hasFilters || hasCustomSort;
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
  const found = tabList.find((tab) => tab.id === activeTabID);
  return (
    <Popover className="relative">
      {({ open, close }) => (
        <>
          <IconPopoverTrigger
            data-element-id="chat-filter-sort-button"
            onClick={() => {
              if (!open) {
                trackVercelEvent("sidebar-buttons", {
                  type: "filter-sort",
                });
              }
              setDraftTags(tags);
              setDraftModelIDs(selectedModelIDs);
              setDraftSortOption(selectedOption);
              setElevenAPIKey("");
            }}
            aria-label={CoreI18n._({
              id: "QrWSOW" /* Filter and sort chats */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={CoreI18n._({
              id: "QrWSOW" /* Filter and sort chats */,
            })}
            position="relative"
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
            {hasFiltersOrSort && <ActiveFilterDot />}
          </IconPopoverTrigger>
          <PopTransition>
            <ChatFilterSortMenu
              data-element-id="chat-filter-sort-menu"
              anchor="bottom end"
              width="screen"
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
                    setSelectedTab={(selectedTab) =>
                      setActiveTabID(selectedTab.id)
                    }
                  />
                </div>
                {activeTabID === "filter" ? (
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
                      {filteredModels.length > 0 ? (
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
                                  {filteredModels.length})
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
                                {filteredModels.map((model) => {
                                  const isChecked = draftModelIDs.includes(
                                    model.id,
                                  );
                                  return (
                                    <LabeledCheckbox
                                      data-element-id="chat-filter-model-checkbox"
                                      data-element-key={model.id}
                                      checked={isChecked}
                                      label={
                                        <InlineRow gap="1.5" minZero>
                                          <ModelAndProviderIcons
                                            model={model.id}
                                            defaultURL={model.iconUrl}
                                            size="size4"
                                          />
                                          <Text truncate>{model.title}</Text>
                                        </InlineRow>
                                      }
                                      containerClassName={chatFilterRowClasses}
                                      labelClassName="min-w-0 truncate"
                                      onChange={() =>
                                        setDraftModelIDs((previousState) =>
                                          isChecked
                                            ? previousState.filter(
                                                (modelID) =>
                                                  modelID !== model.id,
                                              )
                                            : [...previousState, model.id],
                                        )
                                      }
                                      key={model.id}
                                    />
                                  );
                                })}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {filteredChatUniqeTags.length > 0 ? (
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
                                  {filteredChatUniqeTags.length})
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
                                {filteredChatUniqeTags.map((chatUniqeTag) => {
                                  const isChecked = !!draftTags.find(
                                    (tag) => tag.name === chatUniqeTag.name,
                                  );
                                  return (
                                    <LabeledCheckbox
                                      data-element-id="chat-filter-tag-checkbox"
                                      data-element-key={chatUniqeTag.id}
                                      checked={isChecked}
                                      label={
                                        <InlineRow gap="1.5" minZero>
                                          <SmallIconSlot>
                                            <Text
                                              box="2.5"
                                              rounded="full"
                                              style={{
                                                backgroundColor: nameToHexColor(
                                                  chatUniqeTag.name,
                                                ),
                                              }}
                                            />
                                          </SmallIconSlot>
                                          <Text truncate>
                                            {chatUniqeTag.name}
                                          </Text>
                                        </InlineRow>
                                      }
                                      containerClassName={chatFilterRowClasses}
                                      labelClassName="min-w-0 truncate"
                                      onChange={() =>
                                        setDraftTags((previousState) =>
                                          isChecked
                                            ? previousState.filter(
                                                (tag) =>
                                                  tag.id !== chatUniqeTag.id,
                                              )
                                            : [...previousState, chatUniqeTag],
                                        )
                                      }
                                      key={chatUniqeTag.id}
                                    />
                                  );
                                })}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {hasFilterOptions ? null : (
                        <NoResultsFoundText>
                          <Trans id="AxPAXW" /* No results found */ />
                        </NoResultsFoundText>
                      )}
                    </Stack>
                  </Column>
                ) : null}
                {activeTabID === "sort" ? (
                  <Column gap="2">
                    <SortByCard>
                      <Trans id="_HgF9q" /* Sort by */ />
                    </SortByCard>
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
                          <ChatFilterSortOption
                            data-element-id="chat-filter-sort-option-input"
                            type="radio"
                            checked={chatSortOption.id === draftSortOption}
                            onChange={() =>
                              setDraftSortOption(chatSortOption.id)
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
                <ResetRow>
                  <ThemedButton
                    data-element-id="chat-filter-sort-reset-button"
                    theme="transparent"
                    className={joinClassNames(
                      chatFilterButtonClasses,
                      "me-auto",
                    )}
                    onClick={() => {
                      setDraftTags([]);
                      setDraftModelIDs([]);
                      setDraftSortOption(SORT_RECENT_FIRST);
                    }}
                  >
                    <Trans id="OfhWJH" /* Reset */ />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="chat-filter-sort-cancel-button"
                    theme="transparent"
                    className={chatFilterButtonClasses}
                    onClick={() => {
                      setDraftTags(tags);
                      setDraftModelIDs(selectedModelIDs);
                      setDraftSortOption(selectedOption);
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
                      setTags(draftTags);
                      setSelectedModelIDs(draftModelIDs);
                      setSelectedOption(draftSortOption);
                      setElevenAPIKey("");
                      close();
                    }}
                  >
                    <Trans id="DB8zMK" /* Apply */ />
                  </ThemedButton>
                </ResetRow>
              </Column>
            </ChatFilterSortMenu>
          </PopTransition>
        </>
      )}
    </Popover>
  );
};
