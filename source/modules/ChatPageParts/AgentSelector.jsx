import { CheckIcon } from "../icons/CheckIcon.jsx";
import { useMemo, useState } from "react";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatPage.jsx";
import { WidthHeightView } from "../providers/ModelSelector.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Combobox, ComboboxButton } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { Box } from "../components/ui/Box.jsx";
import { ComboboxField } from "../components/ui/ComboboxField.jsx";
import { OptionList } from "../components/ui/OptionList.jsx";
import { OptionRow } from "../components/ui/OptionRow.jsx";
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
        <Box
          insetTo="middle"
          position="absolute"
          clickThrough
          ps="0.5"
          edge="start2"
          className="transform"
        >
          {found ? (
            <ResolvedImageAndCharacterAvatar character={found} size="size7" />
          ) : (
            <ResolvedImageAndCharacterAvatar size="size7" />
          )}
        </Box>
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
        <ComboboxField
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
          variant="soft15"
          layout="filled"
          dimmedWhenDisabled="dark"
          greyWhenDisabled
          rounded="xl"
          text="base"
          font="normal"
          pe="2"
          leading="normal"
          growWide
          py={size === "small" ? "3" : "2.5"}
          scaleSm={size === "small" ? "sm" : undefined}
          className={joinClassNames(
            "ps-[45px]",
            found?.id === "" ? "italic" : "",
          )}
        />
      </Row>
      <OptionList
        data-element-id="agent-select-options"
        anchor={{
          to: "bottom start",
          gap: 10,
        }}
        surface="popup"
        layout="column"
        rounded="xl"
        padding="2"
        placement="floating"
        layer="20"
        scroll="hidden"
        className="[--anchor-max-height:300px]"
        modal={false}
        style={{
          width: "var(--input-width)",
        }}
      >
        <Stack overflow="auto" scrollbar>
          {items.map((character) => (
            <OptionRow
              data-element-id="agents-picker-option"
              data-element-key={character.id}
              tone="strong"
              padding="2"
              cursor="default"
              group
              noSelect
              position="relative"
              className="rounded-xl"
              value={character}
              key={character.id}
            >
              {({ selected, focus }) => (
                <>
                  <Text
                    underneath="hover"
                    layout="row"
                    rounded="xl"
                    position="absolute"
                    fullWidth
                    edges="row"
                    pe="2"
                    insetTo="end"
                    behind
                    className={focus ? "bg-slate-900/10 dark:bg-white/20" : ""}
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
                      scale="base"
                      italic={character.id === ""}
                      weight={selected ? "semibold" : "normal"}
                      className={size === "small" ? "sm:text-sm" : ""}
                    >
                      {character.title}
                    </Text>
                  </Row>
                  {selected ? (
                    <Text
                      layout="row"
                      tone="accent"
                      position="absolute"
                      edges="row"
                      pe="2"
                      insetTo="end"
                      className="dark:text-blue-500"
                    >
                      <CheckIcon className="h-5 w-5" aria-hidden="true" />
                    </Text>
                  ) : null}
                </>
              )}
            </OptionRow>
          ))}
          {items.length === 0 && text !== "" && (
            <Stack
              padding="2"
              textAlign="center"
              antialiased
              cursor="default"
              tone="body"
              textSize="base"
              className={size === "small" ? "sm:text-sm" : ""}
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
      </OptionList>
    </Combobox>
  );
}
