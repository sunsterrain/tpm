import { CheckIcon } from "../icons/CheckIcon.jsx";
import { Combobox, ComboboxButton } from "@headlessui/react";
import { useLingui, Trans } from "@lingui/react";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.jsx";
import { useMemo, useState } from "react";
import { filterByTitleSearch } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Box } from "../components/ui/Box.jsx";
import { ComboboxField } from "../components/ui/ComboboxField.jsx";
import { OptionList } from "../components/ui/OptionList.jsx";
import { OptionRow } from "../components/ui/OptionRow.jsx";
import { Text } from "../components/ui/Text.jsx";
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <polyline
          points="12.5 6.25 9 2.75 5.5 6.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          points="12.5 11.75 9 15.25 5.5 11.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}
function ModelSelector({
  model,
  setModel,
  allModels,
  disabled,
  size = "medium",
  inputClassName,
}) {
  const { _ } = useLingui();
  const found =
    allModels.find((allModel) => allModel.id === model) || allModels[0];
  const [text, setText] = useState("");
  const items = useMemo(
    () => filterByTitleSearch(allModels, text),
    [text, allModels],
  );
  return (
    <Combobox
      value={found}
      onChange={(event) => {
        if (event) {
          setModel(event.id);
          setText("");
        }
      }}
      onClose={() => setText("")}
      disabled={disabled || allModels.length === 0}
    >
      <Row
        data-element-id="model-select"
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
            <ModelAndProviderIcons
              model={found.id}
              defaultURL={found.iconUrl}
              size="rounded-small"
            />
          ) : (
            <ModelAndProviderIcons size="rounded-small" />
          )}
        </Box>
        <ComboboxButton
          data-element-id="model-select-button"
          disabled={disabled || allModels.length === 0}
          className="absolute end-2 top-1/2 transform -translate-y-1/2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500"
        >
          <ScreenReaderText>
            <Trans id="9cUjxN" /* Open model selection menu */ />
          </ScreenReaderText>
          <WidthHeightView className="w-5 h-5" />
        </ComboboxButton>
        <ComboboxField
          data-element-id="model-search-input"
          disabled={disabled || allModels.length === 0}
          displayValue={(selectedModel) => selectedModel?.title || ""}
          onChange={(event) => setText(event.target.value)}
          placeholder={_(
            allModels.length === 0
              ? {
                  id: "aKhyhj" /* Please login to select a model */,
                }
              : {
                  id: "cxgWdM" /* Search models */,
                },
          )}
          variant="soft15"
          layout="filled"
          dimmedWhenDisabled="dark"
          greyWhenDisabled
          rounded="xl"
          fullWidth
          text="base"
          font="normal"
          pe="8"
          leading="normal"
          growWide
          py={size === "small" ? "3" : "2.5"}
          scaleSm={size === "small" ? "sm" : undefined}
          className={joinClassNames("ps-[45px]", inputClassName)}
        />
      </Row>
      <OptionList
        data-element-id="model-select-options"
        anchor={{
          to: "bottom start",
          gap: 10,
        }}
        surface="popup"
        layout="column"
        rounded="xl"
        padding="2"
        placement="floating"
        scroll="hidden"
        className="z-[210] [--anchor-max-height:388px]"
        modal={false}
        style={{
          width: "var(--input-width)",
        }}
      >
        <Stack overflow="auto" scrollbar>
          {items.map((item) => (
            <OptionRow
              data-element-id="model-picker-model-item"
              data-element-key={item.id}
              tone="strong"
              padding="2"
              cursor="default"
              noSelect
              position="relative"
              className="rounded-xl"
              value={item}
              key={item.id}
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
                    <ModelAndProviderIcons
                      model={item.id}
                      defaultURL={item.iconUrl}
                      size="rounded-small"
                    />
                    <Text
                      tone="strong"
                      scale="base"
                      truncate
                      block
                      antialiased
                      weight={selected ? "semibold" : "normal"}
                      className={size === "small" ? "sm:text-sm" : ""}
                    >
                      {item.title}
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
              textAlign="center"
              antialiased
              cursor="default"
              padding="2"
              tone="body"
            >
              <Trans id="ensdru" /* Nothing found for */ />
              {' "'}
              {text}"
            </Stack>
          )}
        </Stack>
      </OptionList>
    </Combobox>
  );
}
export { WidthHeightView };
export { ModelSelector };
