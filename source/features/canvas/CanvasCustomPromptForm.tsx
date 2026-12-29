import { useEffect, useRef, useState, type MouseEventHandler } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { markSelection } from "@lexical/utils";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import { Field, type FieldProps } from "../../shared/ui/Field.tsx";

function EnterYourPromptField(props: FieldProps) {
  return (
    <Field
      className="text-gray-900 dark:text-white rounded-md flex-1 resize-none bg-transparent px-2 block border-0 min-w-0 relative p-0 placeholder:text-gray-400 main-chat-input focus:ring-0"
      {...props}
    />
  );
}

function SendButton(props: ButtonProps) {
  return (
    <Button
      variant="primaryFlat"
      className="rounded-md font-semibold flex items-center gap-1 text-sm px-2.5 py-1 whitespace-nowrap relative focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900"
      {...props}
    />
  );
}

interface CanvasCustomPromptFormProps {
  onSubmit: (event: string) => void;
  onCancel: MouseEventHandler<HTMLButtonElement>;
}

export const CanvasCustomPromptForm = ({ onSubmit, onCancel }: CanvasCustomPromptFormProps) => {
  const [promptText, setPromptText] = useState("");
  const [lexicalComposerContext] = useLexicalComposerContext();
  const inputRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    inputRef.current?.focus();
    return markSelection(lexicalComposerContext, (items) => {
      items.forEach((item: any) => {
        item.style.zIndex = 1;
        item.classList.add("fake-highlight");
      });
    });
  }, [lexicalComposerContext]);
  return (
    <form
      className="flex h-9 w-full min-w-0 gap-2"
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
        placeholder={i18n._("Enter your prompt")}
      />
      <div className="flex justify-end gap-2 shrink-0">
        <SendButton>
          <Trans id=" → Send" />
        </SendButton>
        <Button
          className="font-semibold text-sm text-red-500 hover:underline"
          type="button"
          onClick={onCancel}
        >
          <Trans id="Cancel" />
        </Button>
      </div>
    </form>
  );
};
