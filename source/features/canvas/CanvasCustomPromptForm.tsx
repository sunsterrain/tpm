import { useEffect, useRef, useState } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { markSelection } from "@lexical/utils";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { MouseEventHandler, ComponentProps } from "react";

function EnterYourPromptRow(props: ComponentProps<typeof Row>) {
  return <Row h="9" fullWidth minZero gap="2" align="none" {...props} />;
}

function EnterYourPromptField(props: FieldProps) {
  return (
    <Field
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
      {...props}
    />
  );
}

function SendRow(props: ComponentProps<typeof Row>) {
  return <Row justify="end" gap="2" noShrink align="none" {...props} />;
}

function SendButton(props: ButtonProps) {
  return (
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
      {...props}
    />
  );
}

function CustomPromptCancelButton(props: ButtonProps) {
  return <Button weight="semibold" scale="sm" tone="error" underlineOnHover {...props} />;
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
