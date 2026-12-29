import type { Model } from "../../../shared/types";
import { ChatFilterTrigger } from "./ChatFilterSortElements.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { TabBar } from "../../../shared/ui/TabBar.tsx";
import { SORT_RECENT_FIRST } from "./sortChatsBySelectedOption.ts";
import { FunnelIcon } from "../../../shared/icons/FunnelIcon.tsx";
import { useChatUniqueTags } from "../history/chatListPreferences.ts";
import { trackVercelEvent } from "../../account/accountHelpers.ts";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.ts";
import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.ts";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Popover } from "@headlessui/react";
import { useMemo, useState } from "react";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { ActiveFilterDot, ChatFilterSortMenu } from "./ChatFilterSortElements.tsx";
import { ChatFilterOptions } from "./filterSort/ChatFilterOptions.tsx";
import { ChatSortOptions } from "./filterSort/ChatSortOptions.tsx";
import { ChatFilterSortButtons } from "./filterSort/ChatFilterSortButtons.tsx";

interface ChatFilterSortProps {
  tags?: string[];
  setTags: (draftTags: ((previousTags: any) => any) | ((previousTags: string[]) => any[])) => void;
  models?: Model[];
  selectedModelIDs?: string[];
  setSelectedModelIDs: (next: any) => void;
  selectedOption: string;
  setSelectedOption: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
}

export const ChatFilterSort = ({
  tags = [],
  setTags,
  models = [],
  selectedModelIDs = [],
  setSelectedModelIDs,
  selectedOption,
  setSelectedOption,
}: ChatFilterSortProps) => {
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
          <ChatFilterTrigger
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
            alwaysDark={resolvedSidebarTheme === "always-dark"}
            open={open}
          >
            <CenteredRow position="relative">
              <FunnelIcon size="5" shrinkNone />
            </CenteredRow>
            {hasFiltersOrSort && <ActiveFilterDot />}
          </ChatFilterTrigger>
          <PopTransition>
            <ChatFilterSortMenu
              data-element-id="chat-filter-sort-menu"
              anchor="bottom end"
              width="screen"
              wSm="320px"
              className="[--anchor-padding:1rem]"
            >
              <Column data-element-id="chat-filter-sort-panel" tone="strong" gap="2">
                <Box mt="-2" mx="-2">
                  <TabBar
                    data-element-id="chat-filter-sort-tabs"
                    tabList={tabList}
                    selectedTab={selectedTab}
                    setSelectedTab={(tab: any) => setActiveTabID(tab.id)}
                  />
                </Box>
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
