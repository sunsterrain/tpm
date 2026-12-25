import { CheckIcon } from "../icons/CheckIcon.jsx";
import { useMemo, useState } from "react";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatPage.jsx";
import { WidthHeightView } from "../providers/ModelSelector.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
export function AgentSelector({
  allAgents,
  selectedAgentID,
  setSelectedAgentID,
  disabled,
  size,
}) {
  const [text, setText] = useState("");
  const found =
    allAgents.find((allAgent) => allAgent.id === selectedAgentID) ||
    allAgents[0];
  const items = useMemo(
    () =>
      text === ""
        ? allAgents
        : allAgents.filter((allAgent) =>
            allAgent?.title?.toLowerCase().includes(text.toLowerCase()),
          ),
    [allAgents, text],
  );
  return (
    <Combobox
      value={found}
      onChange={(event) => {
        if (event) {
          setSelectedAgentID(event?.id);
          setText("");
        }
      }}
      onClose={() => setText("")}
      disabled={disabled || allAgents.length === 0}
    >
      <Row
        data-element-id="agent-select"
        position="relative"
        fullWidth
        align="none"
      >
        <div className="ps-0.5 absolute start-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
          {found ? (
            <ResolvedImageAndCharacterAvatar character={found} size="size7" />
          ) : (
            <ResolvedImageAndCharacterAvatar size="size7" />
          )}
        </div>
        <ComboboxButton
          data-element-id="agent-select-button"
          disabled={disabled || allAgents.length === 0}
          className="absolute end-2 top-1/2 transform -translate-y-1/2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500"
        >
          <ScreenReaderText>
            <Trans id="xJVrVC" /* Open agent selection menu */ />
          </ScreenReaderText>
          <WidthHeightView className="w-5 h-5" />
        </ComboboxButton>
        <ComboboxInput
          data-element-id="agent-search-input"
          disabled={disabled || allAgents.length === 0}
          displayValue={(agent) => agent?.title || ""}
          onChange={(event) => setText(event.target.value)}
          placeholder={
            allAgents.length === 0
              ? i18n._({
                  id: "s97dY9" /* There are no agents to select */,
                })
              : i18n._({
                  id: "-7s4fw" /* Search agents */,
                })
          }
          className={joinClassNames(
            found?.id === "" ? "italic" : "",
            "flex-grow disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl ps-[45px] pe-2 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 font-normal leading-normal",
            size === "small" ? "text-base sm:text-sm py-3" : "text-base py-2.5",
          )}
        />
      </Row>
      <ComboboxOptions
        data-element-id="agent-select-options"
        anchor={{
          to: "bottom start",
          gap: 10,
        }}
        className="flex flex-col ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none overflow-hidden p-2 absolute z-20 [--anchor-max-height:300px]"
        modal={false}
        style={{
          width: "var(--input-width)",
        }}
      >
        <Stack overflow="auto" scrollbar>
          {items.map((character) => (
            <ComboboxOption
              data-element-id="agents-picker-option"
              data-element-key={character.id}
              className="group text-slate-900 dark:text-white relative cursor-default select-none p-2 rounded-xl"
              value={character}
              key={character.id}
            >
              {({ selected, focus }) => (
                <>
                  <span
                    className={joinClassNames(
                      focus ? "bg-slate-900/10 dark:bg-white/20" : "",
                      "group-hover:bg-slate-900/10 group-active:bg-slate-900/20 dark:group-hover:bg-white/20 dark:group-active:bg-white/25 rounded-xl -z-0 w-full absolute inset-y-0 end-0 flex items-center pe-2",
                    )}
                  />
                  <Row gap="2">
                    <ResolvedImageAndCharacterAvatar
                      character={character}
                      size="size7"
                    />
                    <Text
                      tone="strong"
                      truncate
                      block
                      antialiased
                      className={joinClassNames(
                        character.id === "" ? "italic" : "",
                        selected ? "font-semibold" : "font-normal",
                        size === "small" ? "text-base sm:text-sm" : "text-base",
                      )}
                    >
                      {character.title}
                    </Text>
                  </Row>
                  {selected ? (
                    <span className="text-blue-600 dark:text-blue-500 absolute inset-y-0 end-0 flex items-center pe-2">
                      <CheckIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  ) : null}
                </>
              )}
            </ComboboxOption>
          ))}
          {items.length === 0 && text !== "" && (
            <Stack
              padding="2"
              textAlign="center"
              antialiased
              cursor="default"
              className={joinClassNames(
                "text-slate-600 dark:text-slate-400",
                size === "small" ? "text-base sm:text-sm" : "text-base",
              )}
            >
              <Trans
                id="28GBZq"
                /* Nothing found for "{query}" */ values={{
                  query: text,
                }}
              />
            </Stack>
          )}
        </Stack>
      </ComboboxOptions>
    </Combobox>
  );
}
