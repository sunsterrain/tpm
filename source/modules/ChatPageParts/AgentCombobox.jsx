import { useEffect, useMemo, useRef, useState } from "react";
import "../ChatPage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
import { Combobox, ComboboxOption } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { CenteredMutedText } from "../components/common/CenteredMutedText.jsx";
import { ComboboxField } from "../components/ui/ComboboxField.jsx";
import { OptionList } from "../components/ui/OptionList.jsx";
export function AgentCombobox({ onEscape, onSelected, systemCharacters }) {
  const [text, setText] = useState("");
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const comboboxInputRef = useRef();
  const debouncedValue = useDebouncedValue(text, 10);
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  const items = useMemo(
    () =>
      isChatFeatureEnabled("defaultCharacters", chatFeatures)
        ? userCharacters || []
        : (userCharacters || []).filter(
            (userCharacter) => userCharacter.type !== "system",
          ),
    [chatFeatures, userCharacters],
  );
  const allCharacters = useMemo(
    () => [
      ...items,
      ...(systemCharacters || []).map((systemCharacter) => ({
        ...systemCharacter,
        isFromOrg: true,
      })),
    ],
    [items, systemCharacters],
  );
  const matchingCharacters = useMemo(
    () =>
      debouncedValue
        ? allCharacters.filter(
            (item) =>
              item.title.toLowerCase().includes(debouncedValue.toLowerCase()) ||
              (item.description || "")
                .toLowerCase()
                .includes(debouncedValue.toLowerCase()),
          )
        : allCharacters,
    [debouncedValue, allCharacters],
  );
  const visibleCharacters = useMemo(
    () => ({
      characters: [...matchingCharacters]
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
      hiddenCount: matchingCharacters.length - 100,
    }),
    [matchingCharacters],
  );
  function resetSearch({ reset } = {}) {
    setText("");
    if (onEscape) {
      onEscape({
        reset,
      });
    }
  }
  useEffect(() => {
    comboboxInputRef.current?.focus();
  }, []);
  return (
    <Combobox
      onChange={(event) => {
        if (event) {
          resetSearch();
          onSelected(event, text);
          setTimeout(() => {
            setUserCharacters((previousUserCharacters) =>
              previousUserCharacters.map((previousUserCharacter) =>
                previousUserCharacter.id !== event.id
                  ? previousUserCharacter
                  : {
                      ...previousUserCharacter,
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
        <Column antialiased gap="2">
          <Stack
            fullWidth
            layout="inline"
            align="center"
            position="relative"
            className="h-[44px]"
          >
            <ComboboxField
              data-element-id="agents-combobox-search-input"
              layout="filled"
              tone="strong"
              hint="slate"
              rounded="xl"
              fullWidth
              text="base"
              font="normal"
              ps="9"
              fill="slatePlain"
              leading="normal"
              fullHeight
              p="2"
              className="dark:bg-slate-950"
              type="search"
              onChange={(event) => {
                setText(event.target.value);
              }}
              placeholder={i18n._({
                id: "4IdIIf" /* Search AI agents... */,
              })}
              onKeyDownCapture={(event) => {
                if (event.key === "Escape") {
                  resetSearch();
                }
                if (event.key === "Backspace" && text.length === 0) {
                  resetSearch({
                    reset: true,
                  });
                }
              }}
              ref={comboboxInputRef}
            />
            <SearchIcon
              className="dark:text-slate-400 text-slate-600 absolute self-center start-2 h-5 w-5 shrink-0"
              aria-hidden="true"
            />
          </Stack>
          <Stack scrollbar className="h-48" overflow="auto">
            <OptionList
              data-element-id="agents-combobox-list"
              as="div"
              static={true}
              textSize="fine"
              padding="y1"
              width="full"
              quiet
            >
              <div>
                {visibleCharacters.characters.map((character) => (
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
                    <Row justify="start" textAlign="start" gap="2">
                      <ResolvedImageAndCharacterAvatar
                        size="rounded-small"
                        character={character}
                      />
                      <Stack
                        tone="strong"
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
                        tone="body"
                        weight="normal"
                        truncate
                        fullWidth
                      >
                        {character.description}
                      </Stack>
                    </Row>
                  </ComboboxOption>
                ))}
                {matchingCharacters.length === 0 ? (
                  <CenteredMutedText>
                    <Trans id="2Pl7Xj" /* No AI agents found */ />
                  </CenteredMutedText>
                ) : null}
                {visibleCharacters.hiddenCount > 0 ? (
                  <CenteredMutedText>
                    {i18n._({
                      id: "yN4Oln" /* {0} more AI agents hidden... */,
                      values: {
                        0: visibleCharacters.hiddenCount,
                      },
                    })}
                  </CenteredMutedText>
                ) : null}
              </div>
            </OptionList>
          </Stack>
        </Column>
      )}
    </Combobox>
  );
}
