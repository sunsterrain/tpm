import * as React from "react";
import { useLexicalComposerContext, markSelection } from "../Canvas.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export const OnSubmitOnCancelView = ({ onSubmit, onCancel }) => {
  let [value, setValue] = React.useState(""),
    [lexicalComposerContext] = useLexicalComposerContext(),
    inputRef = React.useRef(null);
  React.useEffect(() => {
    inputRef.current?.focus();
    return markSelection(lexicalComposerContext, (items) => {
      items.forEach((item) => {
        item.style.zIndex = 1;
        item.classList.add("fake-highlight");
      });
    });
  }, [lexicalComposerContext]);
  return (
    <Stack
      as="form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(value);
      }}
      layout="row"
      className="h-9"
      fullWidth
      minZero
      gap="2"
    >
      <input
        ref={inputRef}
        value={value}
        type="text"
        onChange={(event) => setValue(event.target.value)}
        className={joinClassNames(
          "relative p-0 px-2 block min-w-0 flex-1 rounded-md border-0 text-gray-900 placeholder:text-gray-400 resize-none bg-transparent dark:text-white main-chat-input focus:ring-0",
        )}
        placeholder={i18n._({
          id: "9oAIYm",
        })}
      />
      <Stack layout="row" justify="end" gap="2" noShrink>
        <Button
          variant="primaryFlat"
          rounded="md"
          weight="semibold"
          layout="row"
          gap="1"
          scale="sm"
          padding="tight"
          wrap="nowrap"
          position="relative"
          className="focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900"
        >
          <Trans id="p1BFMF" />
        </Button>
        <button
          type="button"
          onClick={onCancel}
          className="text-red-500 hover:underline text-sm font-semibold"
        >
          <Trans id="dEgA5A" />
        </button>
      </Stack>
    </Stack>
  );
};
