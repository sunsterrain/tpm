import { useEffect, useRef, useState } from "react";
import { useLexicalComposerContext, markSelection } from "../Canvas.jsx";
import "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
export const CanvasCustomPromptForm = ({ onSubmit, onCancel }) => {
  const [promptText, setPromptText] = useState("");
  const [lexicalComposerContext] = useLexicalComposerContext();
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current?.focus();
    return markSelection(lexicalComposerContext, (items) => {
      items.forEach((item) => {
        item.style.zIndex = 1;
        item.classList.add("fake-highlight");
      });
    });
  }, [lexicalComposerContext]);
  return (
    <Row
      as="form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(promptText);
      }}
      h="9"
      fullWidth
      minZero
      gap="2"
      align="none"
    >
      <Field
        ref={inputRef}
        value={promptText}
        type="text"
        onChange={(event) => setPromptText(event.target.value)}
        tone="gray"
        rounded="md"
        grow
        fixedSize
        fill="clear"
        px="2"
        block
        noBorder
        minZero
        className="relative p-0 placeholder:text-gray-400 main-chat-input focus:ring-0"
        placeholder={i18n._({
          id: "9oAIYm" /* Enter your prompt */,
        })}
      />
      <Row justify="end" gap="2" noShrink align="none">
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
          <Trans id="p1BFMF" /* → Send */ />
        </Button>
        <Button
          type="button"
          onClick={onCancel}
          weight="semibold"
          scale="sm"
          tone="error"
          underlineOnHover
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </Button>
      </Row>
    </Row>
  );
};
