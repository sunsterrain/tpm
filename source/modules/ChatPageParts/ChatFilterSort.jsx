import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { TabBar } from "../ui/TabBar.jsx";
import {
  useChatUniqeTags,
  SORT_RECENT_FIRST,
  WidthHeightView21,
  chatFilterSectionHeaderClasses,
  chatFilterRowClasses,
  chatSortOptions,
  chatFilterButtonClasses,
} from "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { joinClassNames, nameToHexColor } from "../ChatUtilities.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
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
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export const ChatFilterSort = ({
  tags = [],
  setTags,
  models = [],
  selectedModelIDs = [],
  setSelectedModelIDs,
  selectedOption,
  setSelectedOption,
}) => {
  let [chatUniqeTags] = useChatUniqeTags([]),
    { i18n } = useLingui(),
    [text, setText] = React.useState("filter"),
    [state, setState] = React.useState(tags),
    [value, setValue] = React.useState(""),
    [state2, setState2] = React.useState(selectedModelIDs),
    [state3, setState3] = React.useState(selectedOption),
    lowerCased = useDebouncedValue(value, 500).toLowerCase(),
    items = React.useMemo(
      () =>
        chatUniqeTags.filter((chatUniqeTag) =>
          chatUniqeTag.name.toLowerCase().includes(lowerCased),
        ),
      [lowerCased, chatUniqeTags],
    ),
    items2 = React.useMemo(
      () =>
        models.filter((model) =>
          model.title.toLowerCase().includes(lowerCased),
        ),
      [lowerCased, models],
    ),
    matches = items2.length > 0 || items.length > 0,
    _ = tags.length > 0 || selectedModelIDs.length > 0,
    matches2 = selectedOption !== SORT_RECENT_FIRST,
    value2 = _ || matches2,
    [value3] = SidebarThemeHook(FOLLOW_APP_THEME),
    tabList = [
      {
        id: "filter",
        label: CoreI18n._({
          id: "o7J4JM",
        }),
      },
      {
        id: "sort",
        label: CoreI18n._({
          id: "f6Hub0",
        }),
      },
    ],
    found = tabList.find((item) => item.id === text);
  return (
    <Popover className="relative">
      {({ open, close }) => (
        <ReactJsxRuntime.Fragment>
          <PopoverButton
            data-element-id="chat-filter-sort-button"
            onClick={() => {
              open ||
                trackVercelEvent("sidebar-buttons", {
                  type: "filter-sort",
                });
              setState(tags);
              setState2(selectedModelIDs);
              setState3(selectedOption);
              setValue("");
            }}
            aria-label={CoreI18n._({
              id: "QrWSOW",
            })}
            data-tooltip-id="global"
            data-tooltip-content={CoreI18n._({
              id: "QrWSOW",
            })}
            className={joinClassNames(
              "always-dark" === value3
                ? "text-white sm:hover:bg-white/20"
                : "text-slate-900 sm:hover:bg-slate-900/20 dark:text-white sm:dark:hover:bg-white/20",
              "always-dark" === value3
                ? open
                  ? "bg-white/25"
                  : ""
                : open
                  ? "bg-slate-900/25 dark:bg-white/25"
                  : "",
              "relative p-2 rounded-lg justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 aspect-square transition-colors",
            )}
          >
            <Stack
              layout="row"
              align="center"
              justify="center"
              position="relative"
            >
              <WidthHeightView21 className="w-5 h-5 flex-shrink-0" />
            </Stack>
            {value2 && (
              <span className="absolute bottom-2 end-2 w-2 h-2 rounded-full bg-orange-500" />
            )}
          </PopoverButton>
          <Transition
            as={React.Fragment}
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
              <Stack
                data-element-id="chat-filter-sort-panel"
                layout="column"
                gap="2"
                className="text-slate-900 dark:text-white"
              >
                <div className="-mx-2 -mt-2">
                  <TabBar
                    data-element-id="chat-filter-sort-tabs"
                    tabList={tabList}
                    selectedTab={found}
                    setSelectedTab={(value4) => setText(value4.id)}
                  />
                </div>
                {"filter" === text ? (
                  <Stack layout="column" gap="2">
                    <SearchInput
                      data-element-id="chat-filter-search-input"
                      placeholder={CoreI18n._({
                        id: "A1taO8",
                      })}
                      type="search"
                      autoComplete="off"
                      value={value}
                      onChange={(event) => setValue(event.target.value)}
                    />
                    <div className="max-h-[260px] overflow-y-auto custom-scrollbar">
                      {items2.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open: open2 }) => (
                            <ReactJsxRuntime.Fragment>
                              <DisclosureButton
                                data-element-id="chat-filter-models-toggle"
                                className={chatFilterSectionHeaderClasses}
                              >
                                <span>
                                  <Trans id="__nm2_" />
                                  {" ("}
                                  {items2.length})
                                </span>
                                <ChevronDownIcon
                                  className={joinClassNames(
                                    "w-3.5 h-3.5 transition-transform",
                                    open2 ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel
                                data-element-id="chat-filter-models-list"
                                role="group"
                              >
                                {items2.map((item) => {
                                  let isChecked = state2.includes(item.id);
                                  return (
                                    <LabeledCheckbox
                                      data-element-id="chat-filter-model-checkbox"
                                      data-element-key={item.id}
                                      checked={isChecked}
                                      label={
                                        <Text
                                          as="span"
                                          layout="row"
                                          className="gap-1.5 min-w-0"
                                        >
                                          <ModelAndProviderIcons
                                            model={item.id}
                                            defaultURL={item.iconUrl}
                                            size="size4"
                                          />
                                          <Text as="span" truncate>
                                            {item.title}
                                          </Text>
                                        </Text>
                                      }
                                      containerClassName={chatFilterRowClasses}
                                      labelClassName="min-w-0 truncate"
                                      onChange={() =>
                                        setState2((previousState2) =>
                                          isChecked
                                            ? previousState2.filter(
                                                (item2) => item2 !== item.id,
                                              )
                                            : [...previousState2, item.id],
                                        )
                                      }
                                      key={item.id}
                                    />
                                  );
                                })}
                              </DisclosurePanel>
                            </ReactJsxRuntime.Fragment>
                          )}
                        </Disclosure>
                      ) : null}
                      {items.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open: open2 }) => (
                            <ReactJsxRuntime.Fragment>
                              <DisclosureButton
                                data-element-id="chat-filter-tags-toggle"
                                className={chatFilterSectionHeaderClasses}
                              >
                                <span>
                                  <Trans id="OYHzN1" />
                                  {" ("}
                                  {items.length})
                                </span>
                                <ChevronDownIcon
                                  className={joinClassNames(
                                    "w-3.5 h-3.5 transition-transform",
                                    open2 ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel
                                data-element-id="chat-filter-tags-list"
                                role="group"
                              >
                                {items.map((item) => {
                                  let isChecked = !!state.find(
                                    (item2) => item2.name === item.name,
                                  );
                                  return (
                                    <LabeledCheckbox
                                      data-element-id="chat-filter-tag-checkbox"
                                      data-element-key={item.id}
                                      checked={isChecked}
                                      label={
                                        <Text
                                          as="span"
                                          layout="row"
                                          className="gap-1.5 min-w-0"
                                        >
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
                                          <Text as="span" truncate>
                                            {item.name}
                                          </Text>
                                        </Text>
                                      }
                                      containerClassName={chatFilterRowClasses}
                                      labelClassName="min-w-0 truncate"
                                      onChange={() =>
                                        setState((previousState) =>
                                          isChecked
                                            ? previousState.filter(
                                                (item2) => item2.id !== item.id,
                                              )
                                            : [...previousState, item],
                                        )
                                      }
                                      key={item.id}
                                    />
                                  );
                                })}
                              </DisclosurePanel>
                            </ReactJsxRuntime.Fragment>
                          )}
                        </Disclosure>
                      ) : null}
                      {matches ? null : (
                        <Text
                          as="p"
                          tone="body"
                          scale="sm"
                          layout="center"
                          className="py-4"
                        >
                          <Trans id="AxPAXW" />
                        </Text>
                      )}
                    </div>
                  </Stack>
                ) : null}
                {"sort" === text ? (
                  <Stack layout="column" gap="2">
                    <div className="px-2 pt-1 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                      <Trans id="_HgF9q" />
                    </div>
                    <div
                      data-element-id="chat-filter-sort-options-list"
                      className="max-h-[200px] overflow-y-auto custom-scrollbar"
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
                            checked={chatSortOption.id === state3}
                            className="h-5 w-5 bg-slate-100 border-slate-400 text-blue-600 focus:ring-blue-600 cursor-pointer"
                            onChange={() => setState3(chatSortOption.id)}
                          />
                          <Text as="span" weight="semibold" truncate>
                            {i18n._(chatSortOption.name)}
                          </Text>
                        </label>
                      ))}
                    </div>
                  </Stack>
                ) : null}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-end items-center gap-1">
                  <ThemedButton
                    data-element-id="chat-filter-sort-reset-button"
                    theme="transparent"
                    className={joinClassNames(
                      chatFilterButtonClasses,
                      "me-auto",
                    )}
                    onClick={() => {
                      setState([]);
                      setState2([]);
                      setState3(SORT_RECENT_FIRST);
                    }}
                  >
                    <Trans id="OfhWJH" />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="chat-filter-sort-cancel-button"
                    theme="transparent"
                    className={chatFilterButtonClasses}
                    onClick={() => {
                      setState(tags);
                      setState2(selectedModelIDs);
                      setState3(selectedOption);
                      setValue("");
                      close();
                    }}
                  >
                    <Trans id="dEgA5A" />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="chat-filter-sort-apply-button"
                    className={chatFilterButtonClasses}
                    onClick={() => {
                      setTags(state);
                      setSelectedModelIDs(state2);
                      setSelectedOption(state3);
                      setValue("");
                      close();
                    }}
                  >
                    <Trans id="DB8zMK" />
                  </ThemedButton>
                </div>
              </Stack>
            </PopoverPanel>
          </Transition>
        </ReactJsxRuntime.Fragment>
      )}
    </Popover>
  );
};
