import { useEffect, useRef, useState } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { markSelection } from "@lexical/utils";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import {
  CustomPromptCancelButton,
  EnterYourPromptField,
  EnterYourPromptRow,
  SendButton,
  SendRow,
} from "./CanvasCustomPromptFormElements.jsx";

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
    <EnterYourPromptRow
      as="form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(promptText);
      }}
    >
      <EnterYourPromptField
        ref={inputRef}
        value={promptText}
        type="text"
        onChange={(event) => setPromptText(event.target.value)}
        placeholder={i18n._({
          id: "9oAIYm" /* Enter your prompt */,
        })}
      />
      <SendRow>
        <SendButton>
          <Trans id="p1BFMF" /* → Send */ />
        </SendButton>
        <CustomPromptCancelButton type="button" onClick={onCancel}>
          <Trans id="dEgA5A" /* Cancel */ />
        </CustomPromptCancelButton>
      </SendRow>
    </EnterYourPromptRow>
  );
};
