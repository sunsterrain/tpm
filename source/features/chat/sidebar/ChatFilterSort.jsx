import { tooltip } from "../../../shared/ui/tooltip.js";
import { TabBar } from "../../../shared/ui/TabBar.jsx";
import { SORT_RECENT_FIRST } from "./sortChatsBySelectedOption.js";
import { FunnelIcon } from "../../../shared/icons/FunnelIcon.jsx";
import { useChatUniqueTags } from "../history/chatListPreferences.js";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.js";
import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.js";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Popover } from "@headlessui/react";
import { useMemo, useState } from "react";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { IconPopoverTrigger } from "../../../shared/ui/buttons/IconPopoverTrigger.jsx";
import { ActiveFilterDot, ChatFilterSortMenu } from "./ChatFilterSortElements.jsx";
import { ChatFilterOptions } from "./filterSort/ChatFilterOptions.jsx";
import { ChatSortOptions } from "./filterSort/ChatSortOptions.jsx";
import { ChatFilterSortButtons } from "./filterSort/ChatFilterSortButtons.jsx";

export const ChatFilterSort = ({
  tags = [],
  setTags,
  models = [],
  selectedModelIDs = [],
  setSelectedModelIDs,
  selectedOption,
  setSelectedOption,
}) => {
  const [chatUniqueTags] = useChatUniqueTags([]);
  const { i18n } = useLingui();
  const [activeTabID, setActiveTabID] = useState("filter");
  const [draftTags, setDraftTags] = useState(tags);
  const [searchText, setSearchText] = useState("");
  const [draftModelIDs, setDraftModelIDs] = useState(selectedModelIDs);
  const [draftSortOption, setDraftSortOption] = useState(selectedOption);
  const normalizedSearchText = useDebouncedValue(searchText, 500).toLowerCase();
  const filteredTags = useMemo(
    () =>
      chatUniqueTags.filter((chatTag) => chatTag.name.toLowerCase().includes(normalizedSearchText)),
    [normalizedSearchText, chatUniqueTags],
  );
  const filteredModels = useMemo(
    () => models.filter((model) => model.title.toLowerCase().includes(normalizedSearchText)),
    [normalizedSearchText, models],
  );
  const hasFilterOptions = filteredModels.length > 0 || filteredTags.length > 0;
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
  const selectedTab = tabList.find((tab) => tab.id === activeTabID);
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
              setSearchText("");
            }}
            aria-label={CoreI18n._({
              id: "QrWSOW" /* Filter and sort chats */,
            })}
            {...tooltip(
              CoreI18n._({
                id: "QrWSOW" /* Filter and sort chats */,
              }),
            )}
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
              <Column data-element-id="chat-filter-sort-panel" tone="strong" gap="2">
                <div className="-mx-2 -mt-2">
                  <TabBar
                    data-element-id="chat-filter-sort-tabs"
                    tabList={tabList}
                    selectedTab={selectedTab}
                    setSelectedTab={(tab) => setActiveTabID(tab.id)}
                  />
                </div>
                {activeTabID === "filter" ? (
                  <ChatFilterOptions
                    searchText={searchText}
                    setSearchText={setSearchText}
                    filteredModels={filteredModels}
                    draftModelIDs={draftModelIDs}
                    setDraftModelIDs={setDraftModelIDs}
                    filteredTags={filteredTags}
                    draftTags={draftTags}
                    setDraftTags={setDraftTags}
                    hasFilterOptions={hasFilterOptions}
                  />
                ) : null}
                {activeTabID === "sort" ? (
                  <ChatSortOptions
                    draftSortOption={draftSortOption}
                    setDraftSortOption={setDraftSortOption}
                    i18n={i18n}
                  />
                ) : null}
                <ChatFilterSortButtons
                  setDraftTags={setDraftTags}
                  setDraftModelIDs={setDraftModelIDs}
                  setDraftSortOption={setDraftSortOption}
                  tags={tags}
                  selectedModelIDs={selectedModelIDs}
                  selectedOption={selectedOption}
                  setSearchText={setSearchText}
                  close={close}
                  setTags={setTags}
                  draftTags={draftTags}
                  setSelectedModelIDs={setSelectedModelIDs}
                  draftModelIDs={draftModelIDs}
                  setSelectedOption={setSelectedOption}
                  draftSortOption={draftSortOption}
                />
              </Column>
            </ChatFilterSortMenu>
          </PopTransition>
        </>
      )}
    </Popover>
  );
};
