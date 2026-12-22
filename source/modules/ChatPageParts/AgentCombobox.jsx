import * as React from "react";
import "../ChatPage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import {
  Combobox,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredMutedText } from "../components/common/CenteredMutedText.jsx";
export function AgentCombobox({ onEscape, onSelected, systemCharacters }) {
  let [text, setText] = React.useState(""),
    [value, callback] = UserCharactersHook(null),
    ref = React.useRef(),
    debouncedValue = useDebouncedValue(text, 10),
    { chatFeatures } = useChatRuntimeContext().serverHostConfig,
    items = React.useMemo(
      () =>
        isChatFeatureEnabled("defaultCharacters", chatFeatures)
          ? value || []
          : (value || []).filter((item) => item.type !== "system"),
      [chatFeatures, value],
    ),
    items2 = React.useMemo(
      () => [
        ...items,
        ...(systemCharacters || []).map((item) => ({
          ...item,
          isFromOrg: true,
        })),
      ],
      [items, systemCharacters],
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
    value2 = React.useMemo(
      () => ({
        characters: [...items3]
          .sort((left, right) =>
            left.lastUsedAt && right.lastUsedAt
              ? new Date(right.lastUsedAt) - new Date(left.lastUsedAt)
              : left.pinned && !right.pinned
                ? -1
                : right.pinned && !left.pinned
                  ? 1
                  : 0,
          )
          .slice(0, 100),
        hiddenCount: items3.length - 100,
      }),
      [items3],
    );
  function callback2({ reset } = {}) {
    setText("");
    onEscape &&
      onEscape({
        reset,
      });
  }
  React.useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <Combobox
      onChange={(event) => {
        if (event) {
          callback2();
          onSelected(event, text);
          setTimeout(() => {
            callback((items4) =>
              items4.map((item) =>
                item.id !== event.id
                  ? item
                  : {
                      ...item,
                      lastUsedAt: new Date(),
                    },
              ),
            );
          }, 1e3);
          setText("");
        }
      }}
    >
      {({ activeOption }) => (
        <Stack antialiased layout="column" gap="2">
          <Stack
            fullWidth
            layout="inline"
            align="center"
            position="relative"
            className="h-[44px]"
          >
            <ComboboxInput
              data-element-id="agents-combobox-search-input"
              className="ps-9 border-none w-full h-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-slate-950 rounded-xl p-2 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base font-normal leading-normal"
              type="search"
              onChange={(event) => {
                setText(event.target.value);
              }}
              placeholder={i18n._({
                id: "4IdIIf",
              })}
              onKeyDownCapture={(event) => {
                event.key === "Escape" && callback2();
                event.key === "Backspace" &&
                  text.length === 0 &&
                  callback2({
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
              data-element-id="agents-combobox-list"
              as="div"
              static={true}
              className="w-full py-1 text-base focus:outline-none sm:text-sm"
            >
              <div>
                {value2.characters.map((character) => (
                  <ComboboxOption
                    data-element-id="agents-combobox-item"
                    data-element-key={character.id}
                    as="div"
                    className={({ focus }) =>
                      (function (...args) {
                        return args.filter(Boolean).join(" ");
                      })(
                        "p-2 cursor-default select-none rounded-xl",
                        focus &&
                          "bg-slate-900/10 transition-colors dark:bg-white/20",
                      )
                    }
                    value={character}
                    key={character.id}
                  >
                    <Stack
                      layout="row"
                      align="center"
                      justify="start"
                      textAlign="start"
                      gap="2"
                    >
                      <ResolvedImageAndCharacterAvatar
                        size="rounded-small"
                        character={character}
                      />
                      <Stack
                        className="text-slate-900 dark:text-white"
                        textSize="base"
                        weight="normal"
                        extraClassName="leading-normal"
                        shrinkNone
                        truncate
                        fitWidth
                      >
                        {character.title}
                      </Stack>
                      <Stack
                        textSize="xs"
                        className="text-slate-600 dark:text-slate-400"
                        weight="normal"
                        truncate
                        fullWidth
                      >
                        {character.description}
                      </Stack>
                    </Stack>
                  </ComboboxOption>
                ))}
                {items3.length === 0 ? (
                  <CenteredMutedText>
                    <Trans id="2Pl7Xj" />
                  </CenteredMutedText>
                ) : null}
                {value2.hiddenCount > 0 ? (
                  <CenteredMutedText>
                    {i18n._({
                      id: "yN4Oln",
                      values: {
                        0: value2.hiddenCount,
                      },
                    })}
                  </CenteredMutedText>
                ) : null}
              </div>
            </ComboboxOptions>
          </Stack>
        </Stack>
      )}
    </Combobox>
  );
}
