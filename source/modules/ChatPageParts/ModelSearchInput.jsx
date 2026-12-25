import "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { filterByTitleSearch } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
export function ModelSearchInput({
  onSelected,
  allModels,
  disabled,
  size = "medium",
}) {
  const { _ } = useLingui();
  const [text, setText] = useState("");
  const items = useMemo(
    () => filterByTitleSearch(allModels, text),
    [text, allModels],
  );
  return (
    <Stack space="2">
      <Row position="relative" fullWidth align="none">
        <Field
          data-element-id="model-search-input"
          disabled={disabled || allModels.length === 0}
          onChange={(event) => setText(event.target.value)}
          placeholder={_({
            id: "cxgWdM" /* Search models */,
          })}
          variant="soft15"
          layout="filled"
          dimmedWhenDisabled="dark"
          greyWhenDisabled
          rounded="xl"
          padding="x4"
          fullWidth
          text="base"
          font="normal"
          leading="normal"
          growWide
          py={size === "small" ? "3" : "2.5"}
          scaleSm={size === "small" ? "sm" : undefined}
        />
      </Row>
      <Stack overflow="auto" scrollbar className="max-h-[300px]">
        {items.map((item) => (
          <Button
            data-element-id="model-picker-model-item"
            data-element-key={item.id}
            tone="strong"
            rounded="xl"
            layout="block"
            fullWidth
            padding="iconMd"
            cursor="pointer"
            position="relative"
            className="select-none hover:bg-gray-100 dark:hover:bg-gray-600"
            onClick={() => {
              onSelected(item);
              setText("");
            }}
            key={item.id}
          >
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
            />
            <InlineRow gap="2">
              <ModelAndProviderIcons
                model={item.id}
                defaultURL={item.iconUrl}
                size="rounded-small"
              />
              <Text
                tone="strong"
                truncate
                block
                antialiased
                scale="base"
                className={size === "small" ? "sm:text-sm" : ""}
              >
                {item.title}
              </Text>
            </InlineRow>
          </Button>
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
    </Stack>
  );
}
