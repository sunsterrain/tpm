import { ComboboxSearchPanel } from "../../shared/ui/menus/ComboboxSearchPanel.jsx";
import { ComboboxListOption } from "../../shared/ui/menus/ComboboxListOption.jsx";
import { useEffect, useMemo, useRef, useState } from "react";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.ts";
import { useUserCharacters } from "./useUserCharacters.ts";
import { Combobox } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { CenteredMutedText } from "./ui/CenteredMutedText.jsx";
import { ComboboxOptionDescription } from "../../shared/ui/layout/ComboboxOptionDescription.jsx";
import { ComboboxOptionTitle } from "../../shared/ui/layout/ComboboxOptionTitle.jsx";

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
        : (userCharacters || []).filter((userCharacter) => userCharacter.type !== "system"),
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
              character.title.toLowerCase().includes(debouncedValue.toLowerCase()) ||
              (character.description || "").toLowerCase().includes(debouncedValue.toLowerCase()),
          )
        : allCharacters,
    [debouncedValue, allCharacters],
  );
  const visibleCharacters = useMemo(
    () => ({
      characters: [...matchingCharacters]
        .sort((left, right) => {
          if (left.lastUsedAt && right.lastUsedAt)
            return new Date(right.lastUsedAt) - new Date(left.lastUsedAt);
          if (left.pinned && !right.pinned) return -1;
          if (right.pinned && !left.pinned) return 1;
          return 0;
        })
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
          }, 1000);
          setInputText("");
        }
      }}
    >
      {({ activeOption }) => (
        <Column antialiased gap="2">
          <ComboboxSearchPanel
            elementIDPrefix="agents-combobox"
            placeholder={i18n._({
              id: "4IdIIf" /* Search AI agents... */,
            })}
            searchText={inputText}
            onSearch={setInputText}
            onClose={resetSearch}
            inputRef={comboboxInputRef}
          >
            <div>
              {visibleCharacters.characters.map((character) => (
                <ComboboxListOption
                  data-element-id="agents-combobox-item"
                  data-element-key={character.id}
                  padded
                  value={character}
                  key={character.id}
                >
                  <Row justify="start" textAlign="start" gap="2">
                    <ResolvedImageAndCharacterAvatar size="rounded-small" character={character} />
                    <ComboboxOptionTitle>{character.title}</ComboboxOptionTitle>
                    <ComboboxOptionDescription>{character.description}</ComboboxOptionDescription>
                  </Row>
                </ComboboxListOption>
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
          </ComboboxSearchPanel>
        </Column>
      )}
    </Combobox>
  );
}
