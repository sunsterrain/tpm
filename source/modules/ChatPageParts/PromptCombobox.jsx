import { EyeIcon } from "../icons/EyeIcon.jsx";
import { usePromptSettings } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { SyncResponseParser } from "../state/SyncResponseParser.jsx";
import { OrganizationUsageMetricsHook } from "../account/OrganizationUsageMetricsHook.jsx";
import {
  Combobox,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function PromptCombobox({ onApply, orgPrompts, onEscape, onPreview }) {
  let callback = OrganizationUsageMetricsHook(),
    [items, callback2] = SyncResponseParser(null),
    { user, loading } = useHostedUser(),
    { chatFeatures } = useChatRuntimeContext().serverHostConfig,
    [promptSettings, setPromptSettings] = usePromptSettings({}),
    [text, setText] = React.useState(""),
    debouncedValue = useDebouncedValue(text, 10),
    ref = React.useRef(null),
    items2 = React.useMemo(
      () =>
        items
          ? [
              ...(orgPrompts || []).map((item) => ({
                ...item,
                isOrgPrompt: true,
                favoritedAt: promptSettings[item.id]?.favoritedAt,
                lastUsedAt: promptSettings[item.id]?.lastUsedAt,
              })),
              ...items,
            ].sort((left, right) => {
              let lastUsedAt = left.lastUsedAt || left.createdAt || 0;
              return (right.lastUsedAt || right.createdAt || 0) - lastUsedAt;
            })
          : [],
      [items, orgPrompts, promptSettings],
    ),
    items3 = React.useMemo(
      () =>
        debouncedValue
          ? items2.filter(
              (item) =>
                item.title
                  .toLowerCase()
                  .includes(debouncedValue.toLowerCase()) ||
                (item.description || "")
                  .toLowerCase()
                  .includes(debouncedValue.toLowerCase()),
            )
          : items2,
      [debouncedValue, items2],
    ),
    matches =
      React.useMemo(
        () => !!chatFeatures?.systemPromptsForOnlyMembers,
        [chatFeatures?.systemPromptsForOnlyMembers],
      ) &&
      ((user && user?.externalUserID === "anonymous") || !user);
  function callback3({ reset } = {}) {
    setText("");
    onEscape &&
      onEscape({
        reset,
      });
  }
  return (
    <Combobox
      onChange={(event) => {
        if (event) {
          event?.isOrgPrompt
            ? setPromptSettings({
                ...promptSettings,
                [event.id]: {
                  ...(promptSettings[event.id] || {}),
                  lastUsedAt: Date.now(),
                },
              })
            : callback2(
                items.map((item) => {
                  item.id === event.id && (item.lastUsedAt = Date.now());
                  return item;
                }),
              );
          onApply(event);
          event.isOrgPrompt &&
            callback({
              promptID: event.id,
            });
          callback3();
          setText("");
        }
      }}
    >
      <Stack antialiased layout="column" gap="2">
        {matches ? (
          <Text
            as="p"
            layout="center"
            className="text-red-600 dark:text-red-500"
            py="4"
          >
            <Trans id="m1DS6L" />
          </Text>
        ) : items2?.length < 1 ? (
          <Text as="p" scale="sm" layout="center" tone="body" padding="4">
            <Trans id="10ZdnN" />
          </Text>
        ) : (
          <ReactJsxRuntime.Fragment>
            <Stack
              fullWidth
              layout="inline"
              align="center"
              position="relative"
              className="h-[44px]"
            >
              <ComboboxInput
                data-element-id="prompt-library-combobox-search-input"
                className="ps-9 border-none w-full h-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-slate-950 rounded-xl p-2 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base font-normal leading-normal"
                type="search"
                autoFocus={true}
                onChange={(event) => {
                  setText(event.target.value);
                }}
                placeholder={i18n._({
                  id: "z-mgCt",
                })}
                onKeyDownCapture={(event) => {
                  event.key === "Escape" && callback3();
                  event.key === "Backspace" &&
                    text.length === 0 &&
                    callback3({
                      reset: true,
                    });
                }}
                ref={ref}
              />
              <SearchIcon
                className="dark:text-slate-400 text-slate-600 absolute self-center start-2 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
            </Stack>
            <Stack scrollbar className="h-48" overflow="auto">
              <ComboboxOptions
                data-element-id="prompt-library-combobox-list"
                as="div"
                static={true}
                className="w-full py-1 text-base focus:outline-none sm:text-sm"
              >
                {matches ? (
                  <p className="text-center text-red-600 dark:text-red-500">
                    <Trans id="m1DS6L" />
                  </p>
                ) : null}
                {matches ? null : text.length > 0 && items3.length === 0 ? (
                  <div className="text-center text-slate-600 dark:text-slate-400 p-4">
                    <Trans id="KaEIDi" />
                  </div>
                ) : (
                  <div>
                    {items3.map((item) => (
                      <ComboboxOption
                        data-element-id="prompt-library-combobox-item"
                        data-element-key={item.id}
                        as="div"
                        className={({ focus }) =>
                          joinClassNames(
                            "cursor-default select-none rounded-xl",
                            focus &&
                              "bg-slate-900/10 transition-colors dark:bg-white/20",
                          )
                        }
                        value={item}
                        key={item.id}
                      >
                        <Stack
                          group
                          layout="row"
                          align="center"
                          justify="between"
                          gap="2"
                        >
                          <Stack
                            padding="2"
                            truncate
                            layout="row"
                            align="center"
                            justify="start"
                            textAlign="start"
                            gap="2"
                          >
                            <Stack
                              className="text-slate-900 dark:text-white"
                              textSize="base"
                              weight="normal"
                              extraClassName="leading-normal"
                              shrinkNone
                              truncate
                              fitWidth
                            >
                              {item.title}
                            </Stack>
                            <Stack
                              textSize="xs"
                              className="text-slate-600 dark:text-slate-400"
                              weight="normal"
                              truncate
                              fullWidth
                            >
                              {item.description}
                            </Stack>
                          </Stack>
                          <div className="group-hover:opacity-100 opacity-100 sm:opacity-0 p-1">
                            <Button
                              data-element-id="prompt-library-combobox-preview-button"
                              data-element-key={item.id}
                              onClick={(event) => {
                                event.stopPropagation();
                                onPreview(item);
                              }}
                              onPointerDown={(event) => {
                                event.preventDefault();
                              }}
                              variant="menu"
                              mutedWhenDisabled
                              slateOutline
                              rounded="lg"
                              layout="inlineCenter"
                              gap="1.5"
                              transition="colors"
                              scale="xs"
                              padding="iconMd"
                              align="center"
                              antialiased
                              outlineOffset
                            >
                              <EyeIcon className="w-4 h-4 shrink-0" />
                              <Trans id="rdUucN" />
                            </Button>
                          </div>
                        </Stack>
                      </ComboboxOption>
                    ))}
                  </div>
                )}
              </ComboboxOptions>
            </Stack>
          </ReactJsxRuntime.Fragment>
        )}
      </Stack>
    </Combobox>
  );
}
