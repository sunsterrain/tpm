import { Column } from "../../shared/ui/Column.tsx";
import { PromptGroupCaption } from "./ui/PromptGroupCaption.tsx";
import { PromptEditIcon } from "./PromptEditorElements.tsx";
import { Trans, useLingui } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { AddNewPromptTitle } from "./PromptFormElements.tsx";
import { CaptionedHeading } from "../../shared/ui/common/CaptionedHeading.tsx";
import { PromptTextArea } from "./ui/PromptTextArea.tsx";
import { InlineCode } from "./ui/InlineCode.tsx";
import type { KeyboardEvent, RefObject, Dispatch } from "react";

interface PromptDetailsFieldsProps {
  inputRef: RefObject<HTMLInputElement | null>;
  title: string | number | string[];
  setTitle: Dispatch<any>;
  handleKeyDown: (event: KeyboardEvent<any> | KeyboardEvent<HTMLTextAreaElement>) => void;
  loading: boolean | undefined;
  description: string | number | string[];
  setDescription: (value: string) => void;
  firstExampleVariable: string;
  secondExampleVariable: string;
  customExampleVariable: string;
  prompt: string | number | string[];
  setPrompt: (value: string) => void;
}

export function PromptDetailsFields({
  inputRef,
  title,
  setTitle,
  handleKeyDown,
  loading,
  description,
  setDescription,
  firstExampleVariable,
  secondExampleVariable,
  customExampleVariable,
  prompt,
  setPrompt,
}: PromptDetailsFieldsProps) {
  const { _: translate } = useLingui();
  return (
    <Column gap="4">
      <PromptGroupCaption>
        <PromptEditIcon />
        <Trans id="YChMiU" /* Prompt Details */ />
      </PromptGroupCaption>
      <Stack space="2">
        <Stack data-element-id="add-new-prompt-title" weight="medium">
          <Trans id="MHrjPM" /* Title */ />
          <Text tone="error" scale="sm">
            *
          </Text>
        </Stack>
        <AddNewPromptTitle
          data-element-id="add-new-prompt-title-input"
          ref={inputRef}
          type="text"
          placeholder={translate({
            id: "3jrgtI" /* Prompt Title (e.g., 'Domain Names Inspirations') */,
          })}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
      </Stack>
      <Stack space="2">
        <CaptionedHeading
          data-element-id="add-new-prompt-description"
          title={<Trans id="Nu4oKW" /* Description */ />}
          caption={<Trans id="CfuxA4" /* Describe what the prompt does for the user. */ />}
        />
        <PromptTextArea
          data-element-id="add-new-prompt-description-input"
          type="text"
          placeholder={translate({
            id: "xVkdoR" /* E.g., A list of domain names based on topics */,
          })}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
      </Stack>
      <Stack space="2">
        <CaptionedHeading
          data-element-id="add-new-prompt-description"
          title={
            <>
              <Trans id="W9uQXX" /* Prompt */ />
              <Text tone="error" scale="sm">
                *
              </Text>
            </>
          }
          caption={
            <Trans
              id="nskWen"
              /* Use <0>{field1Variable}</0> <1>{field2Variable}</1> <2>{otherVariable}</2> to indicate the... */ values={{
                field1Variable: firstExampleVariable,
                field2Variable: secondExampleVariable,
                otherVariable: customExampleVariable,
              }}
              components={{
                0: <InlineCode />,
                1: <InlineCode />,
                2: <InlineCode />,
              }}
            />
          }
        />
        <PromptTextArea
          data-element-id="add-new-prompt-input"
          minRows={14}
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          placeholder={translate({
            id: "ZMHXQC" /* Enter your prompt here... */,
          })}
        />
      </Stack>
    </Column>
  );
}
