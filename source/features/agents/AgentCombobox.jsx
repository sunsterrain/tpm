import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.js";
import { useUserCharacters } from "./useUserCharacters.js";
import { Combobox, ComboboxOption } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { CenteredMutedText } from "../../shared/ui/common/CenteredMutedText.jsx";
import { OptionList } from "../../shared/ui/OptionList.jsx";
import { ComboboxInputFrame } from "../../shared/ui/layout/ComboboxInputFrame.jsx";
import { ComboboxOptionDescription } from "../../shared/ui/layout/ComboboxOptionDescription.jsx";
import { ComboboxOptionTitle } from "../../shared/ui/layout/ComboboxOptionTitle.jsx";
import { ComboboxSearchField } from "../../shared/ui/fields/ComboboxSearchField.jsx";
import { ComboboxSearchIcon } from "../../shared/ui/icons/ComboboxSearchIcon.jsx";

export function AgentCombobox({ onEscape, onSelected, systemCharacters }) {
  const [inputText, setInputText] = useState("");
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const comboboxInputRef = useRef();
  const debouncedValue = useDebouncedValue(inputText, 10);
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
            (character) =>
              character.title
                .toLowerCase()
                .includes(debouncedValue.toLowerCase()) ||
              (character.description || "")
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
    setInputText("");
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
          onSelected(event, inputText);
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
          setInputText("");
        }
      }}
    >
      {({ activeOption }) => (
        <Column antialiased gap="2">
          <ComboboxInputFrame>
            <ComboboxSearchField
              data-element-id="agents-combobox-search-input"
              type="search"
              onChange={(event) => {
                setInputText(event.target.value);
              }}
              placeholder={i18n._({
                id: "4IdIIf" /* Search AI agents... */,
              })}
              onKeyDownCapture={(event) => {
                if (event.key === "Escape") {
                  resetSearch();
                }
                if (event.key === "Backspace" && inputText.length === 0) {
                  resetSearch({
                    reset: true,
                  });
                }
              }}
              ref={comboboxInputRef}
            />
            <ComboboxSearchIcon aria-hidden="true" />
          </ComboboxInputFrame>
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
                      joinClassNames(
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
                      <ComboboxOptionTitle>
                        {character.title}
                      </ComboboxOptionTitle>
                      <ComboboxOptionDescription>
                        {character.description}
                      </ComboboxOptionDescription>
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
