import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { useMemo, useState } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ChevronUpDownIcon } from "../../shared/icons/ChevronUpDownIcon.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Combobox } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { FieldLeadingOverlay } from "../../shared/ui/layout/FieldLeadingOverlay.jsx";
import { OptionHoverBar } from "../../shared/ui/text/OptionHoverBar.jsx";
import { OptionTitle } from "../../shared/ui/text/OptionTitle.jsx";
import { SearchEmptyNote } from "../../shared/ui/layout/SearchEmptyNote.jsx";
import { SelectedOptionMark } from "../../shared/ui/text/SelectedOptionMark.jsx";
import { SelectorOpenButton } from "../../shared/ui/buttons/SelectorOpenButton.jsx";
import { SelectorOption } from "../../shared/ui/menus/SelectorOption.jsx";
import { SelectorOptionList } from "../../shared/ui/menus/SelectorOptionList.jsx";
import { SelectorSearchField } from "../../shared/ui/fields/SelectorSearchField.jsx";

export function AgentSelector({
  allAgents,
  selectedAgentID,
  setSelectedAgentID,
  disabled,
  size,
}) {
  const [query, setQuery] = useState("");
  const selectedAgent =
    allAgents.find((agent) => agent.id === selectedAgentID) || allAgents[0];
  const items = useMemo(
    () =>
      query === ""
        ? allAgents
        : allAgents.filter((agent) =>
            agent?.title?.toLowerCase().includes(query.toLowerCase()),
          ),
    [allAgents, query],
  );
  return (
    <Combobox
      value={selectedAgent}
      onChange={(event) => {
        if (event) {
          setSelectedAgentID(event?.id);
          setQuery("");
        }
      }}
      onClose={() => setQuery("")}
      disabled={disabled || allAgents.length === 0}
    >
      <Row
        data-element-id="agent-select"
        position="relative"
        fullWidth
        align="none"
      >
        <FieldLeadingOverlay>
          {selectedAgent ? (
            <ResolvedImageAndCharacterAvatar
              character={selectedAgent}
              size="size7"
            />
          ) : (
            <ResolvedImageAndCharacterAvatar size="size7" />
          )}
        </FieldLeadingOverlay>
        <SelectorOpenButton
          data-element-id="agent-select-button"
          disabled={disabled || allAgents.length === 0}
        >
          <ScreenReaderText>
            <Trans id="xJVrVC" /* Open agent selection menu */ />
          </ScreenReaderText>
          <ChevronUpDownIcon className="w-5 h-5" />
        </SelectorOpenButton>
        <SelectorSearchField
          data-element-id="agent-search-input"
          disabled={disabled || allAgents.length === 0}
          displayValue={(agent) => agent?.title || ""}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={
            allAgents.length === 0
              ? i18n._({
                  id: "s97dY9" /* There are no agents to select */,
                })
              : i18n._({
                  id: "-7s4fw" /* Search agents */,
                })
          }
          pe="2"
          py={size === "small" ? "3" : "2.5"}
          scaleSm={size === "small" ? "sm" : undefined}
          className={joinClassNames(
            "ps-[45px]",
            selectedAgent?.id === "" ? "italic" : "",
          )}
        />
      </Row>
      <SelectorOptionList
        data-element-id="agent-select-options"
        anchor={{
          to: "bottom start",
          gap: 10,
        }}
        layer="20"
        className="[--anchor-max-height:300px]"
        modal={false}
        style={{
          width: "var(--input-width)",
        }}
      >
        <Stack overflow="auto" scrollbar>
          {items.map((character) => (
            <SelectorOption
              data-element-id="agents-picker-option"
              data-element-key={character.id}
              group
              value={character}
              key={character.id}
            >
              {({ selected, focus }) => (
                <>
                  <OptionHoverBar
                    className={focus ? "bg-slate-900/10 dark:bg-white/20" : ""}
                  />
                  <Row gap="2">
                    <ResolvedImageAndCharacterAvatar
                      character={character}
                      size="size7"
                    />
                    <OptionTitle
                      italic={character.id === ""}
                      weight={selected ? "semibold" : "normal"}
                      className={size === "small" ? "sm:text-sm" : ""}
                    >
                      {character.title}
                    </OptionTitle>
                  </Row>
                  {selected ? (
                    <SelectedOptionMark>
                      <CheckIcon className="h-5 w-5" aria-hidden="true" />
                    </SelectedOptionMark>
                  ) : null}
                </>
              )}
            </SelectorOption>
          ))}
          {items.length === 0 && query !== "" && (
            <SearchEmptyNote
              textSize="base"
              className={size === "small" ? "sm:text-sm" : ""}
            >
              <Trans
                id="28GBZq"
                /* Nothing found for "{query}" */ values={{
                  query,
                }}
              />
            </SearchEmptyNote>
          )}
        </Stack>
      </SelectorOptionList>
    </Combobox>
  );
}
